/**
 * Survey years, oldest → latest.
 *
 * Each year, add the new year here: it is the only edit the Explore and country pages need.
 */
export const SURVEY_YEARS: readonly string[] = ['2022', '2023', '2024', '2025'];

export const LATEST_SURVEY_YEAR: string = SURVEY_YEARS[SURVEY_YEARS.length - 1];

export const PREVIOUS_SURVEY_YEAR: string = SURVEY_YEARS[SURVEY_YEARS.length - 2];

/**
 * Latest and previous year, for the pages that compare exactly two years.
 * The open-science-by-area templates rely on this: they read [0] (previous) and [1] (latest)
 * and only render their overview cards when the arrays have `length === 2`.
 */
export const COMPARISON_SURVEY_YEARS: readonly string[] = SURVEY_YEARS.slice(-2);

/** Id of the survey model published for the given year, e.g. `m-eosc-sb-2025`. */
export const surveyModelId = (year: string): string => `m-eosc-sb-${year}`;

/** The years as prose for data-source captions, e.g. `2022, 2023 and 2024`. */
export const surveyYearsLabel = (years: readonly string[]): string =>
  years.length < 2 ? years.join('') : `${years.slice(0, -1).join(', ')} and ${years[years.length - 1]}`;
