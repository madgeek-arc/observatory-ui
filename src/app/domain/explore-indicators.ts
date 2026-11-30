export type IndicatorFormat = 'percentage' | 'number' | 'currency' | 'category' | 'yes-no';
export type CountryScope = 'ALL_COUNTRIES' | 'SELECTED_COUNTRIES';
export type TimeScope = 'SINGLE_YEAR' | 'TIME_RANGE';

export type RenderStyle =
/** All EU, single year — a single aggregate value; the unit (%, € millions, plain count) comes from `format`, not from this style. */
  | 'SCALAR'
  /** All EU, year range — single-series line chart. */
  | 'LINE_CHART'
  /** Selected countries, single year — one bar per country with the value printed on the right. */
  | 'PROGRESS_BARS'
  /** Selected countries, year range — one line series per selected country. */
  | 'MULTI_SERIES_LINE_CHART'
  /** Selected countries, single year — per-country yes/no. */
  | 'YES_NO'
  /** Selected countries, year range — per-country yes/no plus when it changed, if it did. */
  | 'YES_NO_TIMELINE'
  /** All EU, single year — choropleth. */
  | 'MAP'
  /** All EU, year range — choropleth plus a count of countries that changed since the start year. */
  | 'MAP_WITH_CHANGE_COUNT'
  /** Selected countries, single year — one row per country, one dot per category on a 0–100 scale. */
  | 'PROGRESS_LINE_CHART'
  /** Selected countries, year range, with a selector — one mini line chart per selector
   *  category, one line per selected country inside each. */
  | 'MULTI_LINE_CHARTS'
  /** All EU, single year — graduated (numeric) choropleth plus a ranked top-5 countries list. */
  | 'CHOROPLETH_MAP_WITH_TOP_5'
  /** All EU, year range — one column per year, summed across all countries. */
  | 'COLUMN_CHART'
  /** Selected countries, year range — one column series per selected country,
   *  clustered by year. */
  | 'MULTI_SERIES_COLUMN_CHART'
  /** All EU, single year, with a selector — one bar per selector category. */
  | 'BAR_CHART'
  /** All EU, year range, with a selector — one bar per selector category,
   *  clustered by year. */
  | 'MULTI_SERIES_BAR_CHART'
  /** Selected countries, single year, with a selector — one row per selector
   *  category, one yes/no cell per country, plus an EU reference column. */
  | 'YES_NO_TABLE'
  /** All EU, single year, no selector — one stacked bar across a fixed breakdown
   *  dimension, plus a headline % for its first category and a progress-bar list below. */
  | 'STACKED_BAR_CHART_WITH_PROGRESS_BARS'
  /** All EU, time range — same breakdown dimension as STACKED_BAR_CHART_WITH_PROGRESS_BARS,
   *  but one stacked column per period plus a headline % for the latest period. */
  | 'COLUMN_CHART_WITH_VALUE_LABELS'
  /** Selected countries, time range, with a selector — one row per selector category,
   *  one cell per country showing the first year it went positive within the selected
   *  range, colored by whether that was at the start, the end, or in between. */
  | 'YEAR_ADOPTED_TABLE'
  /** Selected countries, time range, with a selector — one line per country, value =
   *  count of that selector's categories positive that year (not a percentage). */
  | 'COVERAGE_TREND'
  /** Same view as YES_NO_TABLE, offered as the endYear snapshot alongside
   *  YEAR_ADOPTED_TABLE/COVERAGE_TREND — its badge label shows the selected end year. */
  | 'LATEST_YEAR_YES_NO_TABLE'
  /** Selected countries, single year, no selector — same breakdown dimension as
   *  STACKED_BAR_CHART_WITH_PROGRESS_BARS, but one stacked bar per selected country (ranked by
   *  the first category's share) plus a muted EU-average bar at the bottom. */
  | 'MULTI_STACKED_BAR_CHARTS'
  /** Selected countries, time range, with a selector — the "By access type" badge
   *  alongside MULTI_SERIES_LINE_CHART's "Open Access share". Same breakdown dimension
   *  as STACKED_BAR_CHART_WITH_PROGRESS_BARS/COLUMN_CHART_WITH_VALUE_LABELS, but one stacked-column
   *  chart per selected country, arranged in a grid with a shared legend below. */
  | 'SHARE_MULTI_STACKED_COLUMN_CHARTS'
  /** All EU, single year, with a selector — one donut segment per selector category,
   *  ranked-by-size list beside it with a progress bar, percentage and formatted value
   *  per row, and a total figure in the donut's center. */
  | 'PIE_CHART_WITH_PROGRESS_BARS'

  | 'PROGRESS_BARS_NUM_PERCENTAGE'

  /** Selected countries, time range — the "Cumulative" half of a Per Year / Cumulative toggle;
   *  each point is the running total from the range's first year. Both halves render through
   *  the countries-trend view; only its mode input differs. */
  | 'CUMULATIVE_MULTI_SERIES_LINE_CHART'

  /** All EU, time range, with a selector — one stacked column per year, one segment per selector
   *  category, in absolute amounts. The "Amount" half of an Amount / Share toggle. */
  | 'STACKED_COLUMN_CHART'
  /** Same rows and layout as STACKED_COLUMN_CHART, but each column is scaled to 100% so a segment
   *  is that category's share of the year's total. The "Share" half of the same toggle.
   *  Also sent for the single-year all-countries view (oa-9, od-8): one 100% column per document
   *  type, stacked by access type. resolveCardViewKind() tells the two apart by timeScope. */
  | 'SHARE_STACKED_COLUMN_CHART'

  /** Selected countries, time range, with a selector — a row of chips, one per selector category;
   *  the chosen category is drawn as one line per selected country. */
  | 'TABBED_MULTI_SERIES_LINE_CHARTS'

  /** All EU, single year, no selector one row per area with how many countries cover it (‘12 of 29’), plus the
   * average number of areas per country */
  | 'COUNT_BY_AREA_WITH_AVERAGE'

export interface IndicatorViewSelector {
  dimension: string;
  label: string;
  members: string[];
}

export interface IndicatorRenderStyle {
  style: RenderStyle;
  /** Only meaningful when the view has more than one renderStyles entry — used as the switch-badge label. */
  label?: string;
}

export interface IndicatorView {
  countryScope: CountryScope;
  timeScope: TimeScope;
  renderStyles: IndicatorRenderStyle[];
  selector?: IndicatorViewSelector;
  fullWidth: boolean;
  format: IndicatorFormat;
}

export interface ExploreIndicatorConfig {
  id: string;
  indicatorCode: string;
  label: string;
  group: string;
  views: IndicatorView[];
  format: IndicatorFormat;
  presetFilters?: Record<string, string[]>;
  allowedSeriesAggregations: string[];
  allowedAllCountriesAggregations: string[];
}
