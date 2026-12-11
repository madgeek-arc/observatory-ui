import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterOutlet } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { AppComponent } from './app.component';
import { AuthenticationService } from '../survey-tool/app/services/authentication.service';
import { ContributionsDashboardComponent } from '../survey-tool/app/pages/contributions-dashboard/contributions-dashboard.component';
import { DashboardSideMenuService } from '../survey-tool/app/shared/dashboard-side-menu/dashboard-side-menu.service';
import { CookieConsentComponent } from './shared/cookies/cookie-consent.component';
import { FullFooterComponent } from './shared/footer/full-footer.component';
import { TopMenuDashboardComponent } from './shared/top-menu/topmenudashboard/top-menu-dashboard.component';

let pagesCreated = 0;

@Component({ selector: 'app-test-page', template: 'page' })
class PageComponent {
  constructor() {
    pagesCreated++;
  }
}

@Component({ selector: 'app-contributions-dashboard', template: '<router-outlet></router-outlet>', imports: [RouterOutlet] })
class DashboardStubComponent {}

describe('AppComponent', () => {
  beforeEach(() => {
    pagesCreated = 0;
    const state = Object.fromEntries(['isMobile', 'isOpen', 'hasHeader', 'showFooter'].map(name => [name, new BehaviorSubject(false)]));
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'contributions/:id', component: PageComponent }, { path: 'home', component: PageComponent }]),
        { provide: AuthenticationService, useValue: { redirect: vi.fn() } },
        { provide: DashboardSideMenuService, useValue: state }
      ]
    });
    TestBed.overrideComponent(AppComponent, {
      remove: { imports: [ContributionsDashboardComponent, CookieConsentComponent, FullFooterComponent, TopMenuDashboardComponent] },
      add: { imports: [DashboardStubComponent], schemas: [NO_ERRORS_SCHEMA] }
    });
  });

  it.each([
    ['/contributions/co-a', 1],
    ['/home', 0]
  ])('creates the page at %s once, in its own layout', async (url, dashboards) => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();

    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();

    expect(pagesCreated).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('app-contributions-dashboard')).toHaveLength(dashboards);
    expect(fixture.nativeElement.querySelectorAll('app-test-page')).toHaveLength(1);
  });
});
