import {Component, computed, DestroyRef, inject, OnInit, signal, ChangeDetectionStrategy} from "@angular/core";
import {CommonModule} from "@angular/common";
import {Administrator, Coordinator} from "src/survey-tool/app/domain/userInfo";
import {UserService} from "src/survey-tool/app/services/user.service";
import {ActivatedRoute} from "@angular/router";
import {StakeholdersService} from "src/survey-tool/app/services/stakeholders.service";
import {takeUntilDestroyed, toObservable, toSignal} from "@angular/core/rxjs-interop";
import {SurveyService} from "src/survey-tool/app/services/survey.service";
import {Observable, of} from "rxjs";
import {catchError, filter, map, shareReplay, switchMap, take, tap} from "rxjs/operators";
import { StackedColumnComponent } from "src/app/shared/charts/stacked-column-chart/stacked-column.component";
import {NgSelectModule} from "@ng-select/ng-select";
import {FormsModule} from "@angular/forms";
import { colors } from "src/app/domain/chart-color-palette";
import { PageContentComponent } from "src/survey-tool/app/shared/page-content/page-content.component";
import { SidebarMobileToggleComponent } from "src/survey-tool/app/shared/dashboard-side-menu/mobile-toggle/sidebar-mobile-toggle.component";



@Component({
  selector: "app-group-home",
  templateUrl: "group-home.component.html",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, StackedColumnComponent, NgSelectModule, FormsModule,
            PageContentComponent, SidebarMobileToggleComponent],
})

/** The Home page of a coordinator or an administrator group. The route's `groupRole` says which. */
export class GroupHomeComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private surveyService = inject(SurveyService);
  private stakeholdersService = inject(StakeholdersService);

  protected loadingResults = signal(false);

  tooltipPointFormat: string = '{series.name}: <b>{point.y}</b>';

  // Explore page views chart
  exploreCategories = signal<string[]>([]);
  exploreSeries = signal<any[]>([]);
  totalExploreViews = signal(0);

  // Country page views chart
  countryCategories = signal<string[]>([]);
  countrySeries = signal<any[]>([]);
  totalCountryViews = signal(0);
  selectedCountry = signal('');
  countries = signal<string[]>([]);

  /** The charts are only shown for a group that has a survey. */
  private hasSurvey = signal(false);
  private surveyFound$ = toObservable(this.hasSurvey).pipe(filter(Boolean), take(1));

  private readonly isAdministrator = this.route.snapshot.data['groupRole'] === 'administrator';

  private group$ = this.route.params.pipe(
    map(params => params['id'] as string),
    filter(id => !!id),
    switchMap((id: string): Observable<Administrator | Coordinator> => {
      const storedJson = sessionStorage.getItem(this.isAdministrator ? "currentAdministrator" : "currentCoordinator");
      const storedGroup = storedJson ? (JSON.parse(storedJson) as Administrator | Coordinator) : null;

      if (storedGroup && storedGroup.id === id) {
        return of(storedGroup);
      }
      return this.isAdministrator
        ? this.stakeholdersService.getAdministratorById(id)
        : this.stakeholdersService.getCoordinatorById(id);
    }),
    tap(group => this.isAdministrator
      ? this.userService.changeCurrentAdministrator(group)
      : this.userService.changeCurrentCoordinator(group)),
    shareReplay(1)
  );

  private surveyRawData$ = this.group$.pipe(
    tap(() => this.loadingResults.set(true)),
    switchMap(group => this.surveyService.getSurveySummaries({ type: group.type }).pipe(
      // Use map to handle the empty/null check gracefully
      map(res => (res && res.results && res.results.length > 0) ? res.results[0] : null),
      tap(latestSurvey => this.hasSurvey.set(!!latestSurvey)),
      switchMap(latestSurvey => {
        if (!latestSurvey) return of({ name: '', results: [] });

        const params = [
          {key: 'groupId', values: [group.id]},
          {key: 'surveyId', values: [latestSurvey.id]},
          {key: 'quantity', values: ['100']}
        ];

        return this.surveyService.getSurveyEntries(params).pipe(
          map(entries => ({
            name: latestSurvey.name,
            results: entries?.results || []
          }))
        );
      }),
      catchError(err => {
        console.error(err);
        return of({ name: '', results: [] });
      }),
      tap(() => this.loadingResults.set(false))
    )),
    takeUntilDestroyed(this.destroyRef)
  );

  private rawDataSignal = toSignal(this.surveyRawData$, {
    initialValue: { name: '', results: [] }
  });

  public surveyStats = computed(() => {
    const data = this.rawDataSignal();
    if (!data.results.length) return this.getEmptyStats(data.name);

    const totals = data.results.reduce((acc, curr: any) => {
      acc.currSum += curr.progressTotal?.current || 0;
      acc.totalSum += curr.progressTotal?.total || 0;
      if (curr.progressTotal?.current > 0) acc.progressCount++;
      if (curr.validated) acc.valCount++;
      return acc;
    }, { currSum: 0, totalSum: 0, progressCount: 0, valCount: 0 });

    return {
      activeSurveyName: data.name,
      totalParticipants: data.results.length,
      hasProgressCount: totals.progressCount,
      validatedCount: totals.valCount,
      globalProgress: totals.totalSum > 0 ? Math.round((totals.currSum / totals.totalSum) * 100) : 0
    };
  });

  private getEmptyStats(name: string) {
    return { activeSurveyName: name, totalParticipants: 0, hasProgressCount: 0, validatedCount: 0, globalProgress: 0 };
  }

  ngOnInit() {
    this.surveyFound$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadPageViews());
  }

  private loadPageViews() {
    this.stakeholdersService.getExplorePageViews(6)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const allKeys = Object.keys(res.pageviewsPerMonth);
          const allValues = Object.values(res.pageviewsPerMonth) as number[];
          this.exploreCategories.set(allKeys.slice(-6));
          const finalValues = allValues.slice(-6);
          this.exploreSeries.set([{
            name: 'Page Views',
            type: 'column',
            data: finalValues,
            color: colors[0],
            showInLegend: false
          }]);
          this.totalExploreViews.set(finalValues.reduce((a, b) => a + b, 0));
        },
        error: (err) => console.error('Explore Analytics Error:', err)
      });

    this.stakeholdersService.getEOSCSBCountries()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (countries) => {
          this.countries.set(countries);
          if (countries.length > 0) {
            this.selectedCountry.set(countries[0]);
            this.fetchCountryViews(countries[0]);
          }
        },
        error: (err) => console.error('Countries Error:', err)
      });
  }

  fetchCountryViews(country: string) {
    this.countrySeries.set([]);
    this.stakeholdersService.getCountryPageViews(country, 6)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const allKeys = Object.keys(res.pageviewsPerMonth);
          const allValues = Object.values(res.pageviewsPerMonth) as number[];
          this.countryCategories.set(allKeys.slice(-6));
          const finalValues = allValues.slice(-6);
          this.countrySeries.set([{
            name: 'Page Views',
            type: 'column',
            data: finalValues,
            color: colors[0],
            showInLegend: false
          }]);
          this.totalCountryViews.set(finalValues.reduce((a, b) => a + b, 0));
        },
        error: (err) => console.error('Country Analytics Error:', err)
      });
  }

  onCountrySelect(country: string) {
    if (country) {
      this.fetchCountryViews(country);
    }
  }

  getCountryName(code: string): string {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code;
  }
}
