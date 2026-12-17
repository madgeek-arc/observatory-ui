import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, NEVER, of } from 'rxjs';
import { MessagingSystemService } from 'src/messaging-system-ui/services/messaging-system.service';
import { StakeholdersService } from 'src/survey-tool/app/services/stakeholders.service';
import { SurveyService } from 'src/survey-tool/app/services/survey.service';
import { UserService } from 'src/survey-tool/app/services/user.service';
import { GroupHomeComponent } from './group-home/group-home.component';
import { StakeholdersHomeComponent } from './stakeholders/stakeholders-home.component';

const views = { pageviewsPerMonth: { 'November 2026': 2, 'December 2026': 3 } };

describe('page views of the Home pages', () => {
  let params: BehaviorSubject<{ id: string }>;
  /** The route data, which carries the `groupRole` of the group Home page. */
  let data: { groupRole?: string };
  let surveys: object[];
  /** The ids of the groups that have answers. */
  let answered: string[];

  const stakeholdersService = {
    getStakeholder: vi.fn((id: string) => of({ id })),
    getCoordinatorById: vi.fn((id: string) => of({ id, type: 'type' })),
    getAdministratorById: vi.fn((id: string) => of({ id, type: 'type' })),
    getEOSCSBCountries: vi.fn(() => of(['AT', 'GR'])),
    getMonthlyViews: vi.fn((_id: string) => of(views)),
    getExplorePageViews: vi.fn(() => of(views)),
    getCountryPageViews: vi.fn(() => of(views)),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    params = new BehaviorSubject({ id: 'sh-a-GR' });
    data = {};
    surveys = [];
    answered = [];
    TestBed.configureTestingModule({
      providers: [
        { provide: ActivatedRoute, useValue: { params, snapshot: { data } } },
        { provide: Router, useValue: {} },
        { provide: MessagingSystemService, useValue: { getInbox: () => NEVER } },
        { provide: StakeholdersService, useValue: stakeholdersService },
        {
          provide: SurveyService, useValue: {
            getSurveySummaries: () => of({ results: surveys }),
            getSurveyEntries: (parameters: { key: string, values: string[] }[]) => {
              const group = parameters.find(parameter => parameter.key === 'groupId')!.values[0];
              return of({ results: answered.includes(group) ? [{ surveyAnswerId: 'answer' }] : [] });
            },
            getAnswerHistory: () => of({ entries: [] }),
          }
        },
        {
          provide: UserService, useValue: {
            currentStakeholder: of({}),
            changeCurrentStakeholder: () => {},
            changeCurrentCoordinator: () => {},
            changeCurrentAdministrator: () => {},
          }
        },
      ]
    });
  });

  function open<T>(component: Type<T>) {
    TestBed.overrideComponent(component as Type<unknown>, { set: { template: '', imports: [] } });
    const fixture = TestBed.createComponent(component);
    fixture.detectChanges();
    return fixture;
  }

  describe.each([
    ['administrator', 'getAdministratorById', 'getCoordinatorById'],
    ['coordinator', 'getCoordinatorById', 'getAdministratorById'],
  ] as const)('%s', (role, ownRequest, otherRequest) => {
    const component = GroupHomeComponent;

    beforeEach(() => {
      data.groupRole = role;
    });

    it('loads the group of its own role', () => {
      open(component);

      expect(stakeholdersService[ownRequest]).toHaveBeenCalledExactlyOnceWith('sh-a-GR');
      expect(stakeholdersService[otherRequest]).not.toHaveBeenCalled();
    });

    it('are not requested without a survey', () => {
      open(component);

      expect(stakeholdersService.getExplorePageViews).not.toHaveBeenCalled();
      expect(stakeholdersService.getEOSCSBCountries).not.toHaveBeenCalled();
      expect(stakeholdersService.getCountryPageViews).not.toHaveBeenCalled();
    });

    it('are requested once when there is a survey', () => {
      surveys = [{ id: 'survey', name: 'Survey' }];
      const home = open(component).componentInstance;

      expect(stakeholdersService.getExplorePageViews).toHaveBeenCalledTimes(1);
      expect(stakeholdersService.getCountryPageViews).toHaveBeenCalledExactlyOnceWith('AT', 6);
      expect(home.totalExploreViews()).toBe(5);
      expect(home.totalCountryViews()).toBe(5);
    });

    it('are requested when another group with a survey is opened', () => {
      const fixture = open(component);
      surveys = [{ id: 'survey', name: 'Survey' }];
      params.next({ id: 'other' });
      fixture.detectChanges();

      expect(stakeholdersService.getExplorePageViews).toHaveBeenCalledTimes(1);
    });
  });

  describe('stakeholder', () => {
    it('are not requested without answers', () => {
      open(StakeholdersHomeComponent);

      expect(stakeholdersService.getMonthlyViews).not.toHaveBeenCalled();
    });

    it('are requested for each opened group that has answers', () => {
      answered = ['sh-a-GR', 'sh-a-FR'];
      const fixture = open(StakeholdersHomeComponent);
      expect(fixture.componentInstance.totalViews()).toBe(5);

      for (const id of ['sh-a-IT', 'sh-a-FR']) {
        params.next({ id });
        fixture.detectChanges();
      }

      expect(stakeholdersService.getMonthlyViews.mock.calls).toEqual([['sh-a-GR'], ['sh-a-FR']]);
    });
  });
});
