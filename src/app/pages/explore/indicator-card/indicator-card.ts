import { Component, computed, inject, input, linkedSignal, output, signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { of } from "rxjs";
import { catchError, map, startWith, switchMap } from "rxjs/operators";
import { CountryScope, ExploreIndicatorConfig, IndicatorFormat, IndicatorRenderStyle, IndicatorView, RenderStyle, TimeScope } from "../../../domain/explore-indicators";
import { CustomSearchService } from "../custom-search/services/custom-search.service";
import { formatIfNumber } from "../../../domain/format-indicator-value";
import { EuSnapshotCardView } from "./eu-snapshot-card-view/eu-snapshot-card-view";
import { EuTrendCardView } from "./eu-trend-card-view/eu-trend-card-view";
import { CountriesTrendCardView, TrendMode } from "./countries-trend-card-view/countries-trend-card-view";
import { CountriesSnapshotCardView } from "./countries-snapshot-card-view/countries-snapshot-card-view";
import { PolicyMapCardView } from "./policy-map-card-view/policy-map-card-view";
import { PolicyCountriesCardView } from "./policy-countries-card-view/policy-countries-card-view";
import { StackedColumnView } from "./stacked-column-view/stacked-column-view";
import { SelectorTrendCardView } from "./selector-trend-card-view/selector-trend-card-view";
import { SelectorDotPlotCardView } from "./selector-dot-plot-card-view/selector-dot-plot-card-view";
import { SelectorCountriesTrendCardView } from "./selector-countries-trend-card-view/selector-countries-trend-card-view";
import { ChoroplethTopCountriesCardView } from "./choropleth-top-countries-card-view/choropleth-top-countries-card-view";
import { EuColumnTrendCardView } from "./eu-column-trend-card-view/eu-column-trend-card-view";
import { CountriesColumnTrendCardView } from "./countries-column-trend-card-view/countries-column-trend-card-view";
import { SelectorBarChartCardView } from "./selector-bar-chart-card-view/selector-bar-chart-card-view";
import { SelectorYesNoTableCardView } from "./selector-yes-no-table-card-view/selector-yes-no-table-card-view";
import { StackedBarWithProgressCardView } from "./stacked-bar-with-progress-card-view/stacked-bar-with-progress-card-view";
import { StackedColumnWithTotalsCardView } from "./stacked-column-with-totals-card-view/stacked-column-with-totals-card-view";
import { YearAdoptedTableCardView } from "./year-adopted-table-card-view/year-adopted-table-card-view";
import { CoverageTrendCardView } from "./coverage-trend-card-view/coverage-trend-card-view";
import { MultiStackedBarsCardView } from "./multi-stacked-bars-card-view/multi-stacked-bars-card-view";
import { CompositeColumnsLineCardView } from "./composite-columns-line-card-view/composite-columns-line-card-view";
import { SelectorShareTrendCardView } from "./selector-share-trend-card-view/selector-share-trend-card-view";
import { PieWithProgressCardView} from "./pie-with-progress-card-view/pie-with-progress-card-view";
import { ProgressBarsNumPercentageCardView} from "./progress-bars-num-percentage-card-view/progress-bars-num-percentage-card-view";
import { EuAverageColumnTrendCardView } from "./eu-average-column-trend-card-view/eu-average-column-trend-card-view";
import { StackedColumnAmountShareCardView, StackedMode } from "./stacked-column-amount-share-card-view/stacked-column-amount-share-card-view";
import { TabbedCountriesTrendCardView } from "./tabbed-countries-trend-card-view/tabbed-countries-trend-card-view";
import {
  CountByAreaWithAverageCardView
} from "./count-by-area-with-average-card-view/count-by-area-with-average-card-view";

export type CardViewKind = 'eu-snapshot' | 'eu-trend' | 'countries-trend' | 'countries-snapshot' | 'policy-map'
  | 'policy-countries' | 'stacked-column' | 'access-type-trend' | 'access-type-dot-plot' | 'access-type-countries-trend'
  | 'choropleth-top-countries' | 'eu-column-trend' | 'countries-column-trend' | 'selector-bar-chart'
  | 'selector-yes-no-table' | 'stacked-bar-with-progress' | 'stacked-column-with-totals' | 'year-adopted-table'
  | 'coverage-trend' | 'multi-stacked-bars'  | 'composite-column' | 'composite-columns-line' | 'selector-share-trend'
  | 'pie-with-progress' | 'progress-bars-num-percentage' | 'eu-average-column-trend' | 'stacked-column-amount-share'
  | 'tabbed-countries-trend' | 'count-by-area-with-average';

const RENDER_STYLE_TO_VIEW: Record<RenderStyle, CardViewKind> = {
  SCALAR: 'eu-snapshot',
  LINE_CHART: 'eu-trend',
  PROGRESS_BARS: 'countries-snapshot',
  MULTI_SERIES_LINE_CHART: 'countries-trend',
  YES_NO: 'policy-countries',
  YES_NO_TIMELINE: 'policy-countries',
  MAP: 'policy-map',
  MAP_WITH_CHANGE_COUNT: 'policy-map',
  PROGRESS_LINE_CHART: 'access-type-dot-plot',
  MULTI_LINE_CHARTS: 'access-type-countries-trend',
  CHOROPLETH_MAP_WITH_TOP_5: 'choropleth-top-countries',
  COLUMN_CHART: 'eu-column-trend',
  MULTI_SERIES_COLUMN_CHART: 'countries-column-trend',
  BAR_CHART: 'selector-bar-chart',
  MULTI_SERIES_BAR_CHART: 'selector-bar-chart',
  YES_NO_TABLE: 'selector-yes-no-table',
  LATEST_YEAR_YES_NO_TABLE: 'selector-yes-no-table',
  STACKED_BAR_CHART_WITH_PROGRESS_BARS: 'stacked-bar-with-progress',
  COLUMN_CHART_WITH_VALUE_LABELS: 'stacked-column-with-totals',
  YEAR_ADOPTED_TABLE: 'year-adopted-table',
  COVERAGE_TREND: 'coverage-trend',
  MULTI_STACKED_BAR_CHARTS: 'multi-stacked-bars',
  SHARE_MULTI_STACKED_COLUMN_CHARTS: 'composite-columns-line',
  PIE_CHART_WITH_PROGRESS_BARS: 'pie-with-progress',
  PROGRESS_BARS_NUM_PERCENTAGE: 'progress-bars-num-percentage',
  CUMULATIVE_MULTI_SERIES_LINE_CHART: 'countries-trend',
  STACKED_COLUMN_CHART: 'stacked-column-amount-share',
  SHARE_STACKED_COLUMN_CHART: 'stacked-column-amount-share',
  TABBED_MULTI_SERIES_LINE_CHARTS: 'tabbed-countries-trend',
  COUNT_BY_AREA_WITH_AVERAGE: 'count-by-area-with-average'
};

/** How a card's chart shows its values, so the EU average / median footer can show them the same way.
 *  'as-sent': as the backend sends them (view.format: number, currency or percentage).
 *  'share': the card view turns them into % of the total itself (e.g. value / total * 100, stacking: 'percent').
 *  'amount-share-switch': the card has an Amount / Share switch; the format follows it (stackedMode).
 *  Filled in by reading each card view's code: when a card view changes how it shows values, update it here. */
export type FooterValueMode = 'as-sent' | 'share' | 'amount-share-switch';

const FOOTER_VALUE_MODE_BY_CARD_VIEW: Record<CardViewKind, FooterValueMode> = {
  'eu-snapshot': 'as-sent',
  'eu-trend': 'as-sent',
  'countries-trend': 'as-sent',
  'countries-snapshot': 'as-sent',
  'policy-map': 'as-sent',
  'policy-countries': 'as-sent',
  'stacked-column': 'share',                    // stacking: 'percent'
  'access-type-trend': 'share',                 // selector-trend: value / total * 100
  'access-type-dot-plot': 'share',              // selector-dot-plot: value / total * 100
  'access-type-countries-trend': 'share',       // selector-countries-trend: value / total * 100
  'choropleth-top-countries': 'as-sent',
  'eu-column-trend': 'as-sent',
  'countries-column-trend': 'as-sent',
  'selector-bar-chart': 'as-sent',
  'selector-yes-no-table': 'as-sent',
  'stacked-bar-with-progress': 'share',         // bar and rows in %, values in grey
  'stacked-column-with-totals': 'as-sent',      // columns in counts, only the headline is %
  'year-adopted-table': 'as-sent',
  'coverage-trend': 'as-sent',
  'multi-stacked-bars': 'share',                // bars are 100% of each country's total
  'composite-column': 'as-sent',
  'composite-columns-line': 'as-sent',          // columns in counts / €, only the headline is %
  'selector-share-trend': 'share',              // value / total * 100
  'pie-with-progress': 'share',                 // pie and rows in %, amounts in grey
  'progress-bars-num-percentage': 'as-sent',    // value in bold, % in grey
  'eu-average-column-trend': 'as-sent',
  'stacked-column-amount-share': 'amount-share-switch',
  'tabbed-countries-trend': 'as-sent',
  'count-by-area-with-average': 'as-sent'
};

/** Finds the one view matching the current countryScope/timeScope — shared by
 *  resolveCardViewKind() below and by IndicatorCard's own currentView(), which also
 *  needs the view's selector (dimension name), not just its renderStyle. */
export function resolveCurrentView(
  indicator: ExploreIndicatorConfig,
  geographyScope: 'all' | 'select',
  startYear: number,
  endYear: number
): IndicatorView | undefined {
  const countryScope: CountryScope = geographyScope === 'all' ? 'ALL_COUNTRIES' : 'SELECTED_COUNTRIES';
  const timeScope: TimeScope = startYear === endYear ? 'SINGLE_YEAR' : 'TIME_RANGE';

  return indicator.views.find(v => v.countryScope === countryScope && v.timeScope === timeScope);
}

/** Maps an already-resolved view plus a chosen renderStyle (one of that view's
 *  renderStyles entries) to the child view component to render. Kept separate from
 *  resolveCurrentView() because a view can now offer more than one renderStyle — which
 *  one is "chosen" is per-card UI state (IndicatorCard.effectiveRenderStyle), not
 *  something derivable from the view alone. */
export function resolveCardViewKind(
  view: IndicatorView | undefined,
  renderStyle: RenderStyle | undefined
): CardViewKind | undefined {
  if (!view || !renderStyle) {
    return undefined;
  }
  // SELECTED_COUNTRIES is a further split: that ALL_COUNTRIES case ignores country
  // scope entirely (queries countries: [] regardless), so it can't serve a view whose
  // whole point is "one line per selected country" — that gets its own component.
  if (renderStyle === 'MULTI_SERIES_LINE_CHART' && view.selector) {
    return view.countryScope === 'SELECTED_COUNTRIES' ? 'selector-share-trend' : 'access-type-trend';
  }
  // Same style, two views: a selector means "stacked by category" (ost-3, ost-4),
  // no selector means one value per country, shown as the EU average per year (nm-2, osp-3).
  if (renderStyle === 'COLUMN_CHART_WITH_VALUE_LABELS' && !view.selector) {
    return 'eu-average-column-trend';
  }
  // Same style, two views: with a single year it is the document-type distribution (oa-9, od-8:
  // one 100% column per document type, stacked by access type); over a range it is the Share
  // half of inv-2's Amount / Share toggle.
  if (renderStyle === 'SHARE_STACKED_COLUMN_CHART' && view.timeScope === 'SINGLE_YEAR') {
    return 'stacked-column';
  }
  return RENDER_STYLE_TO_VIEW[renderStyle];
}

@Component({
  selector: 'app-indicator-card',
  templateUrl: './indicator-card.html',
  imports: [
    EuSnapshotCardView,
    EuTrendCardView,
    CountriesTrendCardView,
    CountriesSnapshotCardView,
    PolicyMapCardView,
    PolicyCountriesCardView,
    StackedColumnView,
    SelectorTrendCardView,
    SelectorDotPlotCardView,
    SelectorCountriesTrendCardView,
    ChoroplethTopCountriesCardView,
    EuColumnTrendCardView,
    CountriesColumnTrendCardView,
    SelectorBarChartCardView,
    SelectorYesNoTableCardView,
    StackedBarWithProgressCardView,
    StackedColumnWithTotalsCardView,
    YearAdoptedTableCardView,
    CoverageTrendCardView,
    MultiStackedBarsCardView,
    CompositeColumnsLineCardView,
    SelectorShareTrendCardView,
    PieWithProgressCardView,
    ProgressBarsNumPercentageCardView,
    EuAverageColumnTrendCardView,
    StackedColumnAmountShareCardView,
    TabbedCountriesTrendCardView,
    CountByAreaWithAverageCardView
  ]
})
export class IndicatorCard {
  private readonly customSearchService = inject(CustomSearchService);

  indicator = input.required<ExploreIndicatorConfig>();

  readonly closeCard = output<string>();

  readonly currentView = computed<IndicatorView | undefined>(() =>
    resolveCurrentView(
      this.indicator(),
      this.customSearchService.geographyScope(),
      this.customSearchService.startYear(),
      this.customSearchService.endYear()
    )
  );

  /** The format of the cell being rendered — the backend sets it per view, not per preset. */
  readonly format = computed<IndicatorFormat>(() => this.currentView()?.format ?? this.indicator().format);

  readonly aggregations = computed<string[]>(() => {
    const allowed = this.indicator().allowedAllCountriesAggregations;
    return [
      ...(this.customSearchService.showEuAverage() ? ['AVG'] : []),
      ...(this.customSearchService.showMedianValues() ? ['MEDIAN'] : [])
    ].filter(aggregation => allowed.includes(aggregation));
  });

  /** An analytics box is ticked, but the backend allows no all-countries aggregation for this indicator. */
  readonly advancedAnalyticsUnavailable = computed(() =>
    (this.customSearchService.showEuAverage() || this.customSearchService.showMedianValues())
    && this.indicator().allowedAllCountriesAggregations.length === 0
  );

  /** What the footer fetches: AVG and MEDIAN together as soon as either box is ticked,
   *  so ticking the second box doesn't send another call. */
  private readonly requestedAggregations = computed(
    () => {
      const anyTicked = this.customSearchService.showEuAverage() || this.customSearchService.showMedianValues();
      const allowed = this.indicator().allowedAllCountriesAggregations;
      return anyTicked ? ['AVG', 'MEDIAN'].filter(aggregation => allowed.includes(aggregation)) : [];
    },
    { equal: (a, b) => a.join() === b.join() }
  );

  /** EU average / median: the backend aggregates over all EU countries, whatever Geography is set to. */
  private readonly allCountriesParams = computed(() => ({
    id: this.indicator().id,
    countryScope: 'ALL_COUNTRIES',
    yearFrom: this.customSearchService.startYear(),
    yearTo: this.customSearchService.endYear(),
    aggregations: this.requestedAggregations(),
    // A chart in counts or € gets the statistics in that unit; otherwise the backend's default
    // (shares for indicators broken down into shares).
    ...(this.chartShowsShares() ? {} : { basis: 'VALUE' as const })
  } as const));

  /** The backend's per-year all-countries values, undefined when nothing is ticked (or still loading),
   *  'failed' when the call failed.
   *  switchMap drops an older in-flight call when the params change, so a slow old answer can't win. */
  private readonly allCountries = toSignal(
    toObservable(this.allCountriesParams).pipe(
      switchMap(({ id, ...params }) =>
        params.aggregations.length === 0
          ? of(undefined)
          : this.customSearchService.getPresetStatistics(id, params).pipe(
              map(response => {
                const block = response.statistics.find(b => b.kind === 'ACROSS_COUNTRIES');
                return { series: block?.data ?? [], dimensions: block?.dimensions ?? [], basis: block?.note?.basis };
              }),
              catchError(() => of('failed' as const)),
              startWith('loading' as const)
            )
      )
    )
  );

  /** True when the footer's call failed, so the footer can say so instead of disappearing. */
  readonly allCountriesFailed = computed(() => this.allCountries() === 'failed');

  /** True while the EU average / median call is in flight. */
  readonly allCountriesLoading = computed(() => this.allCountries() === 'loading');

  /** What the loading line names: only the ticked statistics (the call fetches both anyway). */
  readonly loadingLabel = computed(() => {
    const labels: Record<string, string> = { AVG: 'EU average', MEDIAN: 'EU median' };
    return this.aggregations().map(statistic => labels[statistic]).join(' and ');
  });

  /** The answer itself, or undefined when there is none (not ticked, loading, or failed). */
  private readonly allCountriesAnswer = computed(() => {
    const allCountries = this.allCountries();
    return allCountries === 'failed' || allCountries === 'loading' ? undefined : allCountries;
  });

  /** Take the list from the answer.
   * Looks for the first item that is not period and not aggregation.
   * If nothing was found (or there's no answer yet), it returns an empty string.*/
  private readonly breakdownDimension = computed(() =>
    this.allCountriesAnswer()?.dimensions.find(d => d !== 'period' && d !== 'aggregation') ?? ''
  );

  /** Labels for the footer when it lists every member (e.g. OA_WITH_LICENSE → "Open Access with licence"). */
  private readonly breakdownMembers = this.customSearchService.dimensionMembersSignal(
    computed(() => ({ indicatorCode: this.indicator().indicatorCode, dimension: this.breakdownDimension() }))
  );

  /** EU average / median of the end year for the footer, as a small table: one row per ticked statistic.
   *  columns holds the category labels when the view shows every category (e.g. all access types),
   *  and is empty when there is a single value per row. Rows with no value at all are left out. */
  readonly summaryRow = computed(() => {
    const allCountries = this.allCountriesAnswer();
    if (!allCountries) {
      return undefined;
    }
    const year = String(this.customSearchService.endYear());
    const categoryDimension = this.breakdownDimension();
    const shownCategory = this.selectedSelectorMember();
    const endYearEntries = allCountries.series.filter(entry =>
      entry.dimensions['period'] === year
      && (!categoryDimension || !shownCategory || entry.dimensions[categoryDimension] === shownCategory));

    // Categories become columns, in the /members order the chart legend uses; unknown codes go last.
    const legendOrder = this.breakdownMembers()?.map(categoryMember => categoryMember.code) ?? [];
    const legendPosition = (categoryCode: string) =>
      legendOrder.includes(categoryCode) ? legendOrder.indexOf(categoryCode) : legendOrder.length;
    const categoryCodes = categoryDimension && !shownCategory
      ? [...new Set<string>(endYearEntries.map(entry => entry.dimensions[categoryDimension]))]
          .sort((first, second) => legendPosition(first) - legendPosition(second))
      : [];
    const categoryLabel = (categoryCode: string) =>
      this.breakdownMembers()?.find(categoryMember => categoryMember.code === categoryCode)?.label ?? categoryCode;

    // basis 'VALUE': the statistics are in the view's own unit (counts, €); otherwise they are shares in %.
    const valueFormat: IndicatorFormat = allCountries.basis === 'VALUE' ? this.format() : 'percentage';
    const formattedValue = (statistic: string, categoryCode?: string) => {
      const value = endYearEntries.find(entry =>
        entry.dimensions['aggregation'] === statistic
        && (!categoryCode || entry.dimensions[categoryDimension] === categoryCode))?.value;
      return formatIfNumber(value, valueFormat);
    };
    const rowTitles: Record<string, string> = { AVG: 'EU Average', MEDIAN: 'EU Median' };
    const rows = this.aggregations()   // ticked AND supported
      .map(statistic => ({
        title: rowTitles[statistic],
        values: categoryCodes.length > 0
          ? categoryCodes.map(categoryCode => formattedValue(statistic, categoryCode))
          : [formattedValue(statistic)]
      }))
      .filter(row => row.values.some(value => value !== undefined));

    return { year, columns: categoryCodes.map(categoryLabel), rows };
  });


  readonly renderStyles = computed<IndicatorRenderStyle[]>(() => {
    const endYear = this.customSearchService.endYear();
    return (this.currentView()?.renderStyles ?? []).map(rs => {
      switch (rs.style) {
        case 'LATEST_YEAR_YES_NO_TABLE': return { ...rs, label: `Status in ${endYear}` };
        case 'STACKED_COLUMN_CHART': return { ...rs, label: `${rs.label} (€)` };
        case 'SHARE_STACKED_COLUMN_CHART': return { ...rs, label: `${rs.label} (%)` };
        default: return rs;
      }
    });
  });


  readonly selectedRenderStyle = signal<RenderStyle | undefined>(undefined);
  readonly effectiveRenderStyle = computed<RenderStyle | undefined>(() => {
    const styles = this.renderStyles();
    const selected = this.selectedRenderStyle();
    return styles.some(s => s.style === selected) ? selected : styles[0]?.style;
  });


  readonly trendMode = computed<TrendMode>(() =>
    this.effectiveRenderStyle() === 'CUMULATIVE_MULTI_SERIES_LINE_CHART' ? 'cumulative' : 'per-year'
  );

  readonly stackedMode = computed<StackedMode>(() =>
    this.effectiveRenderStyle() === 'SHARE_STACKED_COLUMN_CHART' ? 'share' : 'amount'
  );

  readonly cardViewKind = computed<CardViewKind | undefined>(() =>
    resolveCardViewKind(this.currentView(), this.effectiveRenderStyle())
  );

  /** True when the chart shown turns the values into % of the total (see FOOTER_VALUE_MODE_BY_CARD_VIEW),
   *  so the footer asks for the backend's shares; otherwise it asks for basis=VALUE. */
  private readonly chartShowsShares = computed(() => {
    const cardViewKind = this.cardViewKind();
    if (!cardViewKind) {
      return false;
    }
    const mode = FOOTER_VALUE_MODE_BY_CARD_VIEW[cardViewKind];
    return mode === 'share' || (mode === 'amount-share-switch' && this.stackedMode() === 'share');
  });

  /** The selector member the child view shows. Resets to undefined whenever the view changes, so a
   *  member reported by a previous view (e.g. the trend) doesn't stick to a view that shows all members. */
  readonly selectedSelectorMember = linkedSignal<CardViewKind | undefined, string | undefined>({
    source: this.cardViewKind,
    computation: () => undefined
  });

  readonly showChangeCount = computed(() =>
    this.effectiveRenderStyle() === 'MAP_WITH_CHANGE_COUNT'
  );

  readonly needsCountrySelection = computed(() =>
    this.customSearchService.geographyScope() === 'select' &&
    this.customSearchService.selectedCountryIds().size === 0
  );

  selectRenderStyle(style: RenderStyle) {
    this.selectedRenderStyle.set(style);
  }
}
