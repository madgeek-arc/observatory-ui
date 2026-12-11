import { Injectable, Signal, inject, signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import {environment} from "../../../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable, of} from "rxjs";
import { ExploreIndicatorConfig } from "../../../../domain/explore-indicators";
import {catchError, filter, map, startWith, switchMap, scan, timeout} from "rxjs/operators";
import { IndicatorRequestPriority, IndicatorRequestScheduler } from "./indicator-request-scheduler.service";

interface PreDefinedIndicatorsResponse {
  indicatorPresets: ExploreIndicatorConfig[];
}

export interface DashboardItem {
  id: string;
  title: string;
}


export interface IndicatorPresetQueryRequest {
  countries: string[];
  yearFrom: number;
  yearTo: number;
  seriesAggregations: string[];
}

export interface IndicatorQueryResponse {
  metadata: { indicatorCode: string; label: string; valueType: string; unit: string; aggregation: string };
  dimensions: string[];
  data: { dimensions: Record<string, string>; value: number | string | boolean | null; total?: number }[];
  exclusions?: { period: string; dimension: string; member: string; reason: string }[];
}

/** One block of GET /indicators/presets/{id}/statistics. ACROSS_COUNTRIES holds AVG/MEDIAN/MIN/MAX
 *  over the per-country values; its dimensions always have period and aggregation, plus the selector
 *  dimension (e.g. accessStatus) for indicators that have one. For share indicators (note.basis 'SHARE')
 *  each country's value is first its share in % of its own total, so the values arrive as percentages. */
export interface StatisticsBlock {
  kind: 'ACROSS_COUNTRIES' | 'WHOLE_SCOPE';
  /** basis 'SHARE': each country's value was first turned into its share in % of its own total;
   *  'VALUE': the statistics are in the indicator's own unit (counts, €). */
  note?: { basis?: 'SHARE' | 'VALUE' };
  dimensions: string[];
  data: { dimensions: Record<string, string>; value: number | null; memberCount?: number; extremeMember?: string }[];
}

export interface PresetStatistics {
  statistics: StatisticsBlock[];
}

export interface DimensionMember {
  code: string;
  label: string;
  group?: string;
}

interface DimensionMembersResponse {
  members: DimensionMember[];
}

interface UserDashboardResponse {
  id: string;
  items: DashboardItem[];
}

export type QueryState<T> =
  | { status: 'loading'; previous?: T }
  | { status: 'success'; data: T }
  | { status: 'error'};

export const dataOf = <T>(s: QueryState<T>): T | undefined =>
  s.status === 'success' ? s.data : s.status === 'loading' ? s.previous : undefined;

/** One state for a card that waits on several requests: error if any of them failed,
 *  loading while any is still pending, success once all have answered. */
export function combineStates(...states: QueryState<unknown>[]): QueryState<unknown> {
  if (states.some(s => s.status === 'error')) {
    return { status: 'error' };
  }
  if (states.some(s => s.status === 'loading')) {
    const hasContentToKeep = states.every(s => dataOf(s) !== undefined);
    return hasContentToKeep
      ? { status: 'loading', previous: states.map(s => dataOf(s)) }
      : { status: 'loading' };
  }
  return { status: 'success', data: undefined };
}

/** True when the response holds at least one numeric value — the "is there anything
 *  to plot" check most card views use for their empty state. */
export const hasNumericValue = (response: IndicatorQueryResponse | undefined): boolean =>
  !!response?.data.some(point => typeof point.value === 'number');

/** The years the backend has data for — the only choices in the Time period selects. */
export const AVAILABLE_YEARS: readonly number[] = [2021, 2022, 2023, 2024];

/** Indicators that queue behind all the others; every other indicator gets high priority. */
const NORMAL_PRIORITY_INDICATOR_IDS: ReadonlySet<string> = new Set(['oa-1', 'od-1', 'od-8', 'ost-3', 'ost-4']);


@Injectable({providedIn: 'root'})
export class CustomSearchService {
  private readonly base = environment.API_ENDPOINT;
  private readonly scheduler = inject(IndicatorRequestScheduler);

  readonly showEuAverage = signal(false);
  readonly showMedianValues = signal(false);

  readonly startYear = signal(AVAILABLE_YEARS[0]);
  readonly endYear = signal(AVAILABLE_YEARS[AVAILABLE_YEARS.length - 1]);
  readonly geographyScope = signal<'all' | 'select'>('all');
  readonly selectedCountryIds = signal<Set<string>>(new Set());

  constructor(private httpClient: HttpClient) {}

  getPreDefinedIndicators(): Observable<ExploreIndicatorConfig[]> {
    return this.httpClient
      .get<PreDefinedIndicatorsResponse>(this.base + '/indicators/presets')
      .pipe(map(response => response.indicatorPresets));
  }

  getDashboard(): Observable<DashboardItem[]> {
    return this.httpClient
      .get<UserDashboardResponse>(this.base + '/dashboard')
      .pipe(map(res => res.items));
  }

  saveDashboard(items: DashboardItem[]): Observable<UserDashboardResponse> {
    return this.httpClient.put<UserDashboardResponse>(this.base + '/dashboard', items);
  }

  /** Goes through the shared scheduler: at most 5 indicator queries run at once app-wide,
   *  and identical id + request pairs share one HTTP call. */
  queryIndicator(
    id: string,
    request: IndicatorPresetQueryRequest,
    priority: IndicatorRequestPriority = NORMAL_PRIORITY_INDICATOR_IDS.has(id) ? 'normal' : 'high'
  ): Observable<IndicatorQueryResponse> {
    return this.scheduler.schedule(
      `${id}|${JSON.stringify(request)}`,
      this.httpClient.post<IndicatorQueryResponse>(this.base + `/indicators/presets/${id}/query`, request),
      priority
    );
  }

  /** The backend computes these over all countries, whatever countries are selected.
   *  Goes through the same scheduler as queryIndicator, so it shares its 5-call limit and dedup. */
  getPresetStatistics(
    id: string,
    params: {
      countryScope: 'ALL_COUNTRIES' | 'SELECTED_COUNTRIES'; yearFrom: number; yearTo: number; aggregations: string[];
      /** 'VALUE': the statistics in the indicator's own unit (counts, €) instead of each country's share. */
      basis?: 'VALUE';
    }
  ): Observable<PresetStatistics> {
    return this.scheduler.schedule(
      `${id}|statistics|${JSON.stringify(params)}`,
      this.httpClient.get<PresetStatistics>(this.base + `/indicators/presets/${id}/statistics`, {
        params: { ...params, aggregations: params.aggregations.join(',') }
      })
    );
  }

  queryIndicatorState(params: Signal<{id: string; request: IndicatorPresetQueryRequest }>
  ): Signal<QueryState<IndicatorQueryResponse>> {
    return toSignal(
      toObservable(params).pipe(
        switchMap(({ id, request }) =>
          this.queryIndicator(id, request).pipe(
            map(data => ({ status: 'success', data }) as const),
            catchError(() => of({ status: 'error' } as const)),
            startWith({ status: 'loading' } as const)
          )
        ),
        scan<QueryState<IndicatorQueryResponse>, QueryState<IndicatorQueryResponse>>(
          (previousState, nextState) =>
            nextState.status === 'loading'
              ? { status: 'loading', previous: dataOf(previousState) }
              : nextState,
          { status: 'loading' }
        )
      ),
      { initialValue: { status: 'loading' } as QueryState<IndicatorQueryResponse> }
    );
  }

  getDimensionMembers(indicatorCode: string, dimension: string): Observable<DimensionMember[]> {
    return this.httpClient
      .get<DimensionMembersResponse>(this.base + `/indicators/${indicatorCode}/dimensions/${dimension}/members`, {
        params: { limit: 100 }
      })
      .pipe(map(response => response.members));
  }

  /** Same switchMap+catchError shape as queryIndicatorSignal — re-fetches whenever
   *  indicatorCode/dimension changes, and a failed request resolves to undefined
   *  instead of killing the signal for good. The `filter` skips a not-yet-known
   *  dimension (e.g. one derived from another response that hasn't arrived yet)
   *  instead of firing a request with an empty dimension segment in the URL. */
  dimensionMembersSignal(
    params: Signal<{ indicatorCode: string; dimension: string }>
  ): Signal<DimensionMember[] | undefined> {
    return toSignal(
      toObservable(params).pipe(
        filter(({ dimension }) => dimension !== ''),
        switchMap(({ indicatorCode, dimension }) =>
          this.getDimensionMembers(indicatorCode, dimension).pipe(catchError(() => of(undefined)))
        )
      )
    );
  }
}
