import { Component, computed, inject, input, signal } from "@angular/core";
import { outputFromObservable, toObservable } from "@angular/core/rxjs-interop";
import { FormatPercentPipe } from "../../../../shared/pipes/format-percent.pipe";
import { HighchartsChartModule } from "highcharts-angular";
import * as Highcharts from "highcharts";
import { colors } from "../../../../domain/chart-color-palette";
import { axisLabelFormatter, formatPercent, roundHalfUp } from "../../../../domain/format-indicator-value";
import { CustomSearchService, dataOf, hasNumericValue, IndicatorPresetQueryRequest } from "../../custom-search/services/custom-search.service";
import { CardState } from "../../../../shared/card-state/card-state";

@Component({
  selector: 'app-selector-trend-card-view',
  templateUrl: './selector-trend-card-view.html',
  imports: [HighchartsChartModule, CardState, FormatPercentPipe]
})
export class SelectorTrendCardView {
  private readonly customSearchService = inject(CustomSearchService);

  indicatorId = input.required<string>();
  indicatorCode = input.required<string>();
  dimension = input.required<string>();

  Highcharts: typeof Highcharts = Highcharts;
  readonly colors = colors;

  private readonly membersParams = computed(() => ({
    indicatorCode: this.indicatorCode(),
    dimension: this.dimension()
  }));
  private readonly members = this.customSearchService.dimensionMembersSignal(this.membersParams);

  readonly accessTypes = computed(() => this.members()?.map(m => m.code) ?? []);
  readonly accessTypeLabels = computed(() =>
    Object.fromEntries((this.members() ?? []).map(m => [m.code, m.label]))
  );


  readonly selectedAccessType = signal<string | undefined>(undefined);
  readonly effectiveAccessType = computed(() => this.selectedAccessType() ?? this.accessTypes()[0]);

  /** Tells the parent card which access type is shown, so its EU average / median footer matches. */
  readonly selectorMemberChange = outputFromObservable(toObservable(this.effectiveAccessType));

  private readonly queryParams = computed(() => ({
    id: this.indicatorId(),
    request: {
      countries: [],
      yearFrom: this.customSearchService.startYear(),
      yearTo: this.customSearchService.endYear(),
      seriesAggregations: []
    } as IndicatorPresetQueryRequest
  }));

  readonly state = this.customSearchService.queryIndicatorState(this.queryParams);

  private readonly response = computed(() => dataOf(this.state()));

  private readonly years = computed(() => {
    const response = this.response();
    return response ? [...new Set(response.data.map(point => point.dimensions['period']))].sort() : undefined;
  });

  private readonly classifications = computed(() => {
    const response = this.response();
    return response ? [...new Set(response.data.map(p => p.dimensions['classification']))].sort() : [];
  });

  private readonly valueByKey = computed(() => {
    const response = this.response();
    if (!response) {
      return undefined;
    }
    const dimension = this.dimension();
    const map = new Map<string, number>();
    for (const point of response.data) {
      const key = `${point.dimensions[dimension]}|${point.dimensions['classification']}|${point.dimensions['period']}`;
      map.set(key, point.value as number);
    }
    return map;
  });


  private readonly shareSeries = computed(() => {
    const valueByKey = this.valueByKey();
    const years = this.years();
    const accessTypes = this.accessTypes();
    if (!valueByKey || !years) {
      return undefined;
    }
    const accessType = this.effectiveAccessType();

    return this.classifications().map(classification => ({
      classification,
      data: years.map(year => {
        const total = accessTypes.reduce(
          (sum, type) => sum + (valueByKey.get(`${type}|${classification}|${year}`) ?? 0), 0
        );
        const value = valueByKey.get(`${accessType}|${classification}|${year}`) ?? 0;
        return total > 0 ? roundHalfUp((value / total) * 100) : 0;
      })
    }));
  });


  readonly latestShares = computed(() => {
    const series = this.shareSeries();
    if (!series) {
      return undefined;
    }
    return series.map(s => ({ label: s.classification, value: s.data[s.data.length - 1] }));
  });

  /** "Open Access share in 2024": says what the % under the chart is, so it isn't read as a count. */
  readonly latestSharesCaption = computed(() => {
    const years = this.years();
    return years?.length
      ? `${this.accessTypeLabels()[this.effectiveAccessType()]} share in ${years[years.length - 1]}`
      : '';
  });

  readonly chartOptions = computed<Highcharts.Options | undefined>(() => {
    const series = this.shareSeries();
    const years = this.years();
    if (!series || !years) {
      return undefined;
    }

    return {
      chart: { type: 'line', height: 260 },
      colors,
      title: { text: undefined },
      credits: { enabled: false },
      exporting: { enabled: false },
      xAxis: { categories: years },
      yAxis: { min: 0, max: 100, title: { text: undefined }, labels: { formatter: axisLabelFormatter('percentage') } },
      tooltip: { pointFormatter: function () { return `${this.series.name}: ${formatPercent(this.y ?? 0)}`; } },
      plotOptions: {
        line: { marker: { enabled: true, radius: 4, symbol: 'circle' } }
      },
      legend: { enabled: false },
      series: series.map(s => ({
        type: 'line' as const,
        name: s.classification,
        data: s.data
      }))
    };
  });

  selectAccessType(type: string) {
    this.selectedAccessType.set(type);
  }

  readonly isEmpty = computed(() => !hasNumericValue(this.response()));
}
