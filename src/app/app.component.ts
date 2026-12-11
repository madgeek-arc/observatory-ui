import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgStyle } from '@angular/common';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationSkipped, Router, RouterOutlet } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { filter, map, startWith } from "rxjs/operators";
import { AuthenticationService } from "../survey-tool/app/services/authentication.service";
import { DashboardSideMenuService } from "../survey-tool/app/shared/dashboard-side-menu/dashboard-side-menu.service";
import { ContributionsDashboardComponent } from "../survey-tool/app/pages/contributions-dashboard/contributions-dashboard.component";
import { CookieConsentComponent } from "./shared/cookies/cookie-consent.component";
import { FullFooterComponent } from "./shared/footer/full-footer.component";
import { TopMenuDashboardComponent } from "./shared/top-menu/topmenudashboard/top-menu-dashboard.component";

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        NgStyle,
        RouterOutlet,
        TopMenuDashboardComponent,
        ContributionsDashboardComponent,
        FullFooterComponent,
        CookieConsentComponent
    ]
})
export class AppComponent {
  private layoutService = inject(DashboardSideMenuService);
  private router = inject(Router);
  private auth = inject(AuthenticationService);

  private currentUrl = toSignal(
    this.router.events.pipe(
      // A first navigation that fails or is cancelled still leaves the page with an address
      filter(event => event instanceof NavigationEnd || event instanceof NavigationCancel
        || event instanceof NavigationError || event instanceof NavigationSkipped),
      map(() => this.router.url),
      startWith(this.router.navigated ? this.router.url : null)
    )
  );

  /** The layout depends on the address, and switching it after the page is created would create the page again */
  hasNavigated = computed(() => this.currentUrl() !== null);

  isContributionsDashboardRoute = computed(() =>
    this.currentUrl()?.startsWith('/contributions')
  );

  isEOSCReadinessDashboardRoute = computed(() => {
    const url = this.currentUrl() ?? '';
    return (
      url.startsWith('/eoscreadiness') ||
      url.startsWith('/explore') ||
      url.startsWith('/country/')
    );
  });

  isFormBuilderRoute = computed(() =>
    this.currentUrl()?.startsWith('/fb')
  );

  title = 'observatory-ui';
  // The layout service keeps these in BehaviorSubjects, so each has a value right away
  smallScreen = toSignal(this.layoutService.isMobile, {requireSync: true});
  isOpen = toSignal(this.layoutService.isOpen, {requireSync: true});
  hasHeader = toSignal(this.layoutService.hasHeader, {requireSync: true});
  showFooter = toSignal(this.layoutService.showFooter, {requireSync: true});

  constructor() {
    this.auth.redirect();
  }

  // isContributionsDashboardRoute() {
  //   return (this.router.url.startsWith('/contributions'));
  // }
  //
  // isEOSCReadinessDashboardRoute() {
  //   return (this.router.url.startsWith('/eoscreadiness')
  //     || this.router.url.startsWith('/explore')
  //     || this.router.url.startsWith('/country/')
  //   );
  // }

}
