import { Component, DestroyRef, inject, Input, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Stakeholder } from "src/survey-tool/app/domain/userInfo";
import { UserService } from "src/survey-tool/app/services/user.service";
import { ActivatedRoute, Router } from "@angular/router";
import { StakeholdersService } from "src/survey-tool/app/services/stakeholders.service";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";
import { SurveyService } from "src/survey-tool/app/services/survey.service";
import { EMPTY, combineLatest} from "rxjs";
import { switchMap, tap } from "rxjs/operators";
import { StackedColumnComponent } from "src/app/shared/charts/stacked-column-chart/stacked-column.component";
import {DisplayEntries} from "src/survey-tool/app/domain/survey";
import {MessagingSystemService} from "src/messaging-system-ui/services/messaging-system.service";
import {TopicThread} from "src/messaging-system-ui/app/domain/messaging";

@Component({
  selector: 'app-stakeholders-home',
  templateUrl: `./stakeholders-home.component.html`,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, StackedColumnComponent]
})

export class StakeholdersHomeComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private stakeholdersService = inject(StakeholdersService);
  private surveyService = inject(SurveyService);
  private userService = inject(UserService);
  private messagingService = inject(MessagingSystemService);


  currentGroup: Stakeholder | null = null;
  latestAnswerInfo = signal<any>(null);
  loading = signal(false);
  recentHistory = signal<DisplayEntries[]>([]);
  recentThreads = signal<TopicThread[]>([]);
  loadingThreads = signal(false);

  tooltipPointFormat: string = '{series.name}: <b>{point.y}</b>';

  // Highchart
  viewCategories = signal<string[]>([]);
  viewSeries = signal<any[]>([]);
  totalViews = signal(0);

  /** The open group, once it is known to have answers. The chart is only shown then. */
  private answeredGroupId = signal<string | null>(null);
  private answeredGroupId$ = toObservable(this.answeredGroupId);


  ngOnInit() {
    this.userService.currentStakeholder.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(next => {
        this.currentGroup = next;
        if (next.id) {
          this.fetchRecentThreads(next.id);
        }
      });

    this.answeredGroupId$.pipe(
      switchMap(id => id ? this.stakeholdersService.getMonthlyViews(id) : EMPTY),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (res) => {
        console.log('--- Analytics Test Success ---');

        const allKeys = Object.keys(res.pageviewsPerMonth);
        const allValues = Object.values(res.pageviewsPerMonth);

        this.viewCategories.set(allKeys.slice(-6));
        const finalValues = allValues.slice(-6);

        this.viewSeries.set([{
          name: 'Page Views',
          type: 'column',
          data: finalValues,
          color: '#11a18d',
          showInLegend: false
        }]);
        this.totalViews.set(finalValues.reduce((a, b) => a + b, 0));
      },
      error: (err) => console.error('Analytics Error:', err)
    });

    this.route.params.pipe(takeUntilDestroyed(this.destroyRef),
      switchMap(params => {
        const id = params['id'];
        if (!id) return EMPTY;
        this.loading.set(true);

        const storedGroup = this.currentGroup || JSON.parse(sessionStorage.getItem("currentStakeholder"));
        if (!storedGroup || storedGroup.id !== id) {
          return this.stakeholdersService.getStakeholder(id).pipe(
            switchMap(st => {
              this.userService.changeCurrentStakeholder(st);
              return [id];
            })
          );
        }
        return [id];
      }),
      switchMap(id => {
        const urlParameters = [
          { key: 'groupId', values: [id] },
          { key: 'stakeholderId', values: [id] },
          { key: 'sort', values: ['creation_date'] },
          { key: 'order', values: ['desc'] }
        ];
        return this.surveyService.getSurveyEntries(urlParameters).pipe(
          tap(res => this.answeredGroupId.set(res?.results?.length > 0 ? id : null))
        );
      }),
      switchMap(res => {
        if (res?.results?.length > 0) {
          this.latestAnswerInfo.set(res.results[0]);
          return this.surveyService.getAnswerHistory(this.latestAnswerInfo().surveyAnswerId);
        }
        this.loading.set(false);
        return EMPTY;
      })
    ).subscribe({
      next: (historyRes) => {
        if (historyRes?.entries) {
          this.recentHistory.set(historyRes.entries
            .sort((a, b) => b.time - a.time)
            .slice(0, 3));
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
      }
    });
  }

  navigateToMySurveys() {
    if ( this.currentGroup && this.currentGroup.id ) {
      this.router.navigate(['/contributions', this.currentGroup.id, 'mySurveys']);
    }
  }

  navigateToSupportPage() {
    if ( this.currentGroup && this.currentGroup.id ) {
      this.router.navigate(['/contributions', this.currentGroup.id, 'support']);
    }
  }

  navigateToHistory() {
    const surveyId = this.latestAnswerInfo()?.surveyId;
    const answerId = this.latestAnswerInfo()?.surveyAnswerId;

    if (surveyId && answerId) {
      this.router.navigate(['../', 'mySurveys', surveyId, answerId, 'history'],
        { relativeTo: this.route }
      );
    }
  }

  fetchRecentThreads(groupId: string) {
    this.loadingThreads.set(true);

    this.messagingService.getInbox(groupId).subscribe({
      next: (response: any) => {
        if (response && response.content) {
          console.log('Recent Threads:', response.content);
          this.recentThreads.set(response.content.slice(0, 3));
        } else {
          this.recentThreads.set([]);
        }
        this.loadingThreads.set(false);
      },
      error: (err) => {
        console.error('API Error:', err);
        this.loadingThreads.set(false);
      }
    });
  }

  navigateToMessages() {
    if (this.currentGroup && this.currentGroup.id) {
      this.router.navigate(['/contributions', this.currentGroup.id, 'messages']);
    }
  }


  stripHtml(html: string) {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '');
  }


  // TODO: Uncomment when PDF implementation is ready
  // modelAnswer() {
  //   const surveyId = this.latestAnswerInfo.surveyId;
  //   const answerId = this.latestAnswerInfo.surveyAnswerId;
  //   console.log(`Model: ${surveyId}, Answer: ${answerId}`);
  //
  //   zip(
  //     this.surveyService.getSurvey(surveyId),
  //     this.surveyService.getAnswer(answerId)
  //   ).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
  //     next: ([model, answer]) => {
  //       console.log('Success. Model downloaded!');
  //
  //       console.log('- MODEL (Structure) -');
  //       console.log(model);
  //
  //       console.log('- ANSWER (User Answers) -');
  //       console.log(answer);
  //     },
  //     error: (err) => {
  //       console.error('Error:', err);
  //     }
  //   });
  // }
}
