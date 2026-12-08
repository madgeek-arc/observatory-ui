import { Component, computed, inject, input } from "@angular/core";
import { HighchartsChartModule } from "highcharts-angular";
import * as Highcharts from "highcharts";
import { colors } from "../../../../domain/chart-color-palette";
import { CustomSearchService, dataOf, hasNumericValue, IndicatorPresetQueryRequest } from "../../custom-search/services/custom-search.service";
import { CardState } from "../../../../shared/card-state/card-state";
import { IndicatorFormat } from "../../../../domain/explore-indicators";
import { axisLabelFormatter, formatIfNumber } from "../../../../domain/format-indicator-value";

@Component({
  selector: 'app-eu-column-trend-card-view',
  templateUrl: './eu-column-trend-card-view.html',
  imports: [HighchartsChartModule, CardState]
})
export class EuColumnTrendCardView {
  private readonly customSearchService = inject(CustomSearchService);

  indicatorId = input.required<string>();
  format = input.required<IndicatorFormat>();

  Highcharts: typeof Highcharts = Highcharts;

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

  /** One total per year, summed across every country — the response gives us
   *  per-country per-year points, not a pre-aggregated EU total.
   *  A year with no numeric value stays in the list as null, so it keeps its place on the axis. */
  private readonly yearlyTotals = computed(() => {
    const response = this.response();
    if (!response) {
      return undefined;
    }
    const sums = new Map<string, number | null>();
    for (const point of response.data) {
      const year = point.dimensions['period'];
      const sum = sums.get(year) ?? null;
      if (typeof point.value === 'number') {
        sums.set(year, (sum ?? 0) + point.value);
      } else {
        sums.set(year, sum);
      }
    }
    return [...sums.entries()].sort(([a], [b]) => a.localeCompare(b));
  });

  readonly chartOptions = computed<Highcharts.Options | undefined>(() => {
    const totals = this.yearlyTotals();
    if (!totals) {
      return undefined;
    }
    const format = this.format();
    return {
      chart: { type: 'column', height: 200 },
      title: { text: undefined },
      credits: { enabled: false },
      exporting: { enabled: false },
      xAxis: { categories: totals.map(([year]) => year) },
      yAxis: { min: 0, maxPadding: 0.15, title: { text: undefined }, labels: { formatter: axisLabelFormatter(format) } },
      tooltip: { enabled: false },
      plotOptions: {
        column: {
          color: colors[0],
          dataLabels: { enabled: true, format: '{point.formattedValue}' }
        }
      },
      legend: { enabled: false },
      series: [{
        type: 'column',
        name: 'Total',
        data: totals.map(([, value]) => ({ y: value, formattedValue: formatIfNumber(value, format) }))
      }]
    };
  });

  readonly isEmpty = computed(() => !hasNumericValue(this.response()));
}
