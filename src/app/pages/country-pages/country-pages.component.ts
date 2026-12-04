import { Component, DestroyRef, effect, inject, OnInit, ChangeDetectionStrategy, signal } from "@angular/core";
import { ActivatedRoute, RouterOutlet } from "@angular/router";
import { LowerCasePipe, NgOptimizedImage } from "@angular/common";
import { countries } from "../../domain/countries";
import { DataShareService } from "./services/data-share.service";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { SurveyPublicAnswer } from "./services/coutry-pages.service";
import {
  DashboardSideMenuComponent, MenuItem, MenuSection
} from "src/survey-tool/app/shared/dashboard-side-menu/dashboard-side-menu.component";
import {
  DashboardSideMenuService
} from "src/survey-tool/app/shared/dashboard-side-menu/dashboard-side-menu.service";
import { forkJoin, of } from "rxjs";
import { catchError, map, switchMap } from "rxjs/operators";
import { sectionGroup, sectionLabel, WidgetConfig } from "../../domain/country-page-indicators";
import { COMPARISON_SURVEY_YEARS, surveyModelId } from "../../domain/survey-years";
import {
  CountryPageIndicatorsService, DefaultsDoc, EditingScope,
  GLOBAL_DATA_COUNTRY, GLOBAL_SCOPE_CODE, GLOBAL_SCOPE_LABEL, OverrideDoc
} from "./services/country-page-indicators.service";

@Component({
    selector: 'app-country-pages',
    imports: [
        RouterOutlet,
        LowerCasePipe,
        NgOptimizedImage,
        DashboardSideMenuComponent
    ],
    templateUrl: './country-pages.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['../../../assets/css/explore-sidebar.less', '../../../assets/css/explore-dashboard.less']
})


export class CountryPagesComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  modelsIds: string[] = COMPARISON_SURVEY_YEARS.map(surveyModelId); // [previous, latest]: sections read [0] and [1]
  OSModelId = 'm-GPFhURKK';

  stakeholderId?: string;
  countryStakeholderId?: string;
  countryCode = signal<string>(undefined);
  countryName = signal<string>(undefined);

  hasSidebar = true;
  hasAdminMenu = false;
  menuSections = signal<MenuSection[]>([]);
  menuItems: MenuItem[] = [];
  back = signal<MenuItem>(null);
  isConfigMode = false;

  private route = inject(ActivatedRoute);
  private dataService = inject(DataShareService);
  private surveyAnswer = inject(SurveyPublicAnswer);
  private layoutService = inject(DashboardSideMenuService);
  protected indicatorsService = inject(CountryPageIndicatorsService);

  constructor() {
    // Config preview: keep the left-nav in step with the card toggles — a section whose whole group
    // is switched off gets its menu entry struck through (see applyMenuHiddenState). Reading the
    // visibility signal makes this re-run on every toggle. The sidebar is an Eager child that reads
    // `customClass` off the items, so a changed menu is handed over as a new array (the OnPush view
    // would otherwise not refresh it).
    effect(() => {
      this.indicatorsService.visibility();
      if (this.applyMenuHiddenState()) {
        this.menuSections.set([{items: this.menuItems}]);
      }
    });
  }

  ngOnInit() {
    this.isConfigMode = this.route.snapshot.pathFromRoot
      .some(r => r.routeConfig?.path === 'country/:code/configuration');

    // Whether the shared section/card components render with the admin controls or publicly.
    this.indicatorsService.mode.set(this.isConfigMode ? 'config' : 'public');

    this.back.set(this.isConfigMode ? null : new MenuItem('back', 'Back to country selection', null, '/country-pages', '', null, null, 'uk-text-uppercase back_button uk-margin'));

    // Card-visibility config. The editing scope is encoded in the :code itself
    // (GLOBAL_SCOPE_CODE === 'EU' vs a real country), so route.params alone re-emits on a switch.
    this.loadVisibilityConfig();

    this.route.params.subscribe(params => {
      this.countryCode.set(params['code']);

      // The Global default (EU) is not a real stakeholder — it borrows GLOBAL_DATA_COUNTRY's
      // survey data for its preview. countryCode stays the path segment so the section menu links
      // remain in /country/EU/..., but all data/stats are fetched under the backing country code.
      const isGlobal = this.countryCode() === GLOBAL_SCOPE_CODE;
      const dataCode = isGlobal ? GLOBAL_DATA_COUNTRY : this.countryCode();

      this.dataService.countryCode.next(dataCode);
      // Flag/label follow the path code (EU for the Global default), while data uses dataCode (FR).
      this.dataService.displayCountryCode.next(this.countryCode());
      this.stakeholderId = 'sh-eosc-sb-' + dataCode;
      this.countryStakeholderId = 'sh-country-' + dataCode;

      this.countryName.set(isGlobal ? GLOBAL_SCOPE_LABEL : this.findCountryByCode(this.countryCode()));
      this.dataService.countryName.next(this.countryName());

      this.initMenuItems();
      this.layoutService.setOpen(true);

      this.modelsIds.forEach((modelId, index) => {
        this.surveyAnswer.getAnswer(this.stakeholderId, modelId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (answer) => {
            this.dataService.setItemAt(index, answer);
            // this.surveyAnswers[index] = answer;
          },
          error: (error) => {console.error(error);}
        });
      });

      this.surveyAnswer.getOSAnswer(this.countryStakeholderId, this.OSModelId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (answer) => {
          this.dataService.countrySurveyAnswer.next(answer);
        }
      });

      this.surveyAnswer.getOSAnswerMetadata(this.countryStakeholderId, this.OSModelId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (metadata) => {
          this.dataService.countrySurveyAnswerMetaData.next(metadata);
        }
      });

    });
  }

  /**
   * Loads the working card-visibility state, reacting to the :code — which encodes both the
   * country and the editing scope (GLOBAL_SCOPE_CODE === 'EU' is the Global default). A single
   * switchMap keeps only the latest result — a fast scope/country change cancels the in-flight
   * request, and there is no nested subscribe.
   *
   *  - public page:   effective/merged visibility (nothing locked)
   *  - config global: the type-wide defaults document (nothing locked)
   *  - config country: the country's own override + the Global default (the lock floor),
   *                    fetched in parallel so hidden-in-global indicators can be disabled.
   */
  private loadVisibilityConfig(): void {
    this.route.params.pipe(
      switchMap(params => {
        const groupId = 'sh-eosc-sb-' + params['code'];

        if (!this.isConfigMode) {
          // Public page: the backend's effective visibility folds in the per-country override but
          // NOT the Global default floor, so we apply that floor here — a globally hidden indicator
          // stays hidden even when the country's override marks it visible. The country's own stored
          // choice is untouched (read-time only). No lock floor — nothing is editable here.
          return forkJoin({
            effective: this.indicatorsService.getEffective('eosc-sb', groupId).pipe(catchError(() => of({ widgets: [] as WidgetConfig[] }))),
            defaults: this.indicatorsService.getDefaults('eosc-sb').pipe(catchError(() => of(null as DefaultsDoc | null))),
          }).pipe(
            map(({ effective, defaults }) => ({
              widgets: this.indicatorsService.applyGlobalFloor(effective.widgets, defaults?.widgets),
              docId: '',
              floor: null as WidgetConfig[] | null,
            }))
          );
        }

        const scope: EditingScope = params['code'] === GLOBAL_SCOPE_CODE ? 'global' : 'country';
        this.indicatorsService.editingScope.set(scope);

        if (scope === 'global') {
          return this.indicatorsService.getDefaults('eosc-sb').pipe(
            map(doc => ({ widgets: doc?.widgets, docId: doc?.id ?? '', floor: null as WidgetConfig[] | null })),
            catchError(() => of({ widgets: [] as WidgetConfig[], docId: '', floor: null as WidgetConfig[] | null }))
          );
        }

        return forkJoin({
          override: this.indicatorsService.getOverrides('eosc-sb', groupId).pipe(catchError(() => of(null as OverrideDoc | null))),
          defaults: this.indicatorsService.getDefaults('eosc-sb').pipe(catchError(() => of(null as DefaultsDoc | null))),
        }).pipe(
          map(({ override, defaults }) => ({
            widgets: override?.widgets,
            docId: override?.id ?? '',
            floor: defaults?.widgets ?? null,
          }))
        );
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(({ widgets, docId, floor }) => {
      this.indicatorsService.setGlobalFloor(floor);
      this.indicatorsService.setState(widgets, docId);
    });
  }

  findCountryByCode(countryCode: string) {
    let country = countries.find(elem=> elem.id === countryCode);
    if (country && country.name)
      return country.name;
    else
      return countryCode;
  }

  initMenuItems() {
    const menuItems: MenuItem[] = [];

    const base = this.isConfigMode
      ? '/country/' + this.countryCode() + '/configuration'
      : '/country/' + this.countryCode();

    menuItems.push(new MenuItem('0', 'General R&D Overview', null, base + '/general', null, {}));
    menuItems.push(new MenuItem('1', 'Policy overview', null, base + '/policy', null, {}));
    menuItems.push(new MenuItem('2', 'Open Access Publications', null, base + '/publications', null, {}));
    menuItems.push(new MenuItem('3', 'Open Data', null, base + '/open-data', null, {}));
    menuItems.push(new MenuItem('4', 'FAIR Data', null, base + '/fair-data', null, {}));
    menuItems.push(new MenuItem('5', 'Data Management', null, base + '/data-management', null, {}));
    menuItems.push(new MenuItem('6', 'Citizen Science', null, base + '/citizen-science', null, {}));
    menuItems.push(new MenuItem('7', 'Repositories', null, base + '/repositories', null, {}));
    menuItems.push(new MenuItem('8', 'Open Science Training', null, base + '/science-training', null, {}));
    menuItems.push(new MenuItem('9', sectionLabel('Open Software'), null, base + '/open-software', null, {}));

    this.menuItems = menuItems;
    this.applyMenuHiddenState();
    this.menuSections.set([{items: menuItems}]);
  }

  /**
   * Config preview only: flag each section's menu item when its group has no visible card left, so
   * the shared sidebar strikes the label (`.menu-item-hidden`). Mirrors the in-page hidden notice —
   * both derive from `groupVisibleCount === 0`. Public pages don't strike (hidden sections are
   * dropped there instead). The menu item titles are the catalog `group` labels, renamed only through sectionLabel().
   */
  private applyMenuHiddenState(): boolean {
    if (!this.isConfigMode) {
      return false;
    }
    let changed = false;
    for (const item of this.menuItems) {
      const group = sectionGroup(item.title);
      const hidden = this.indicatorsService.groupTotal(group) > 0
        && this.indicatorsService.groupVisibleCount(group) === 0;
      const customClass = hidden ? 'menu-item-hidden' : null;
      if (item.customClass !== customClass) {
        item.customClass = customClass;
        changed = true;
      }
    }
    return changed;
  }

  public get open() {
    return this.layoutService.open;
  }

  public get hover() {
    return this.layoutService.hover;
  }

}
