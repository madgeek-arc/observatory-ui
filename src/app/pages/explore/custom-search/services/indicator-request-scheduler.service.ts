import { Injectable } from "@angular/core";
import { defer, Observable, Subscription } from "rxjs";
import { finalize, share } from "rxjs/operators";

export type IndicatorRequestPriority = 'normal' | 'high';

interface QueuedRequest {
  priority: IndicatorRequestPriority;
  start: () => void;
}

interface InFlightRequest {
  shared: Observable<unknown>;
  entry: QueuedRequest;
}

/**
 * One app-wide budget for indicator queries: at most MAX_CONCURRENT run at a time,
 * the rest wait here (high priority first, FIFO inside each priority).
 * A slot is freed on complete, on error and on unsubscribe; a request cancelled
 * while still queued never takes a slot.
 */
@Injectable({ providedIn: 'root' })
export class IndicatorRequestScheduler {
  static readonly MAX_CONCURRENT = 5;

  private active = 0;
  private readonly queue: QueuedRequest[] = [];
  private readonly inFlight = new Map<string, InFlightRequest>();

  /** Runs `source` once a slot is free. Callers with the same key share one request while it is queued or running. */
  schedule<T>(key: string, source: Observable<T>, priority: IndicatorRequestPriority = 'normal'): Observable<T> {
    return defer(() => {
      const existing = this.inFlight.get(key);
      if (existing) {
        if (priority === 'high') {
          this.promote(existing.entry);
        }
        return existing.shared as Observable<T>;
      }

      const entry: QueuedRequest = { priority, start: () => {} };
      const shared = this.limited(source, entry).pipe(
        finalize(() => this.inFlight.delete(key)),
        share()   // one source subscription for every caller; the last unsubscribe cancels it
      );
      this.inFlight.set(key, { shared, entry });
      return shared;
    });
  }

  private limited<T>(source: Observable<T>, entry: QueuedRequest): Observable<T> {
    return new Observable<T>(subscriber => {
      let started = false;
      let inner: Subscription | undefined;

      entry.start = () => {
        started = true;
        this.active++;
        // A separate observer (not `subscriber` itself) so `inner.unsubscribe()` below fully
        // tears the request down before drain() hands its slot to the next one.
        inner = source.subscribe({
          next: value => subscriber.next(value),
          error: err => subscriber.error(err),
          complete: () => subscriber.complete()
        });
      };
      this.enqueue(entry);
      this.drain();

      // Runs exactly once: after complete, after error, or on unsubscribe.
      return () => {
        if (started) {
          inner?.unsubscribe();
          this.active--;
          this.drain();
        } else {
          this.remove(entry);
        }
      };
    });
  }

  private drain(): void {
    while (this.active < IndicatorRequestScheduler.MAX_CONCURRENT && this.queue.length > 0) {
      this.queue.shift()!.start();
    }
  }

  private enqueue(entry: QueuedRequest): void {
    if (entry.priority === 'normal') {
      this.queue.push(entry);
      return;
    }
    const firstNormal = this.queue.findIndex(queued => queued.priority === 'normal');
    this.queue.splice(firstNormal === -1 ? this.queue.length : firstNormal, 0, entry);
  }

  private remove(entry: QueuedRequest): void {
    const index = this.queue.indexOf(entry);
    if (index !== -1) {
      this.queue.splice(index, 1);
    }
  }

  /** Moves a still-queued request ahead of the normal ones; a running request is left alone. */
  private promote(entry: QueuedRequest): void {
    if (entry.priority === 'high' || !this.queue.includes(entry)) {
      return;
    }
    this.remove(entry);
    entry.priority = 'high';
    this.enqueue(entry);
  }
}
