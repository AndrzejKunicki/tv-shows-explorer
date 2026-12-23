import { onPageHidden } from '@src/lib/page-visibility';
import { request } from './request';
import { getToken } from './token';
import type { AnalyticsEventRecord } from './types';
import { getVisitorId } from './visitor';

/** Events are sent in batches: at most this long after the first one waits. */
export const ANALYTICS_FLUSH_MS = 5000;
/** The most events in one request (the server takes no more). */
export const ANALYTICS_BATCH_SIZE = 50;

interface QueuedEvent {
  event: AnalyticsEventRecord;
  /** The session the event belongs to: whose it is, is decided by the moment it happened, not by the sending. */
  token: string | null;
}

/**
 * Events waiting to be sent. Batching is a detail of the channel, like aborting a search, so it lives here:
 * tasks only hand over events. Analytics never bothers the user: a failed batch is dropped.
 */
let queue: QueuedEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | undefined;
let stopWatchingPage: (() => void) | undefined;

const sendBatch = async (batch: QueuedEvent[]) => {
  const events = batch.map((item) => item.event);
  const body = { visitorId: getVisitorId(), sentAt: Date.now(), events };
  try {
    await request<void>('/api/analytics/events', { method: 'POST', body, token: batch[0].token, keepalive: true });
  } catch {
    // Analytics is best effort: the user must not notice that it failed
  }
};

/** Sends everything that waits now, one request per session (and per 50 events). */
export const flushAnalytics = async () => {
  clearTimeout(flushTimer);
  flushTimer = undefined;
  const batches: QueuedEvent[][] = [];
  for (const item of queue) {
    const last = batches.at(-1);
    if (last && last[0].token === item.token && last.length < ANALYTICS_BATCH_SIZE) {
      last.push(item);
      continue;
    }

    batches.push([item]);
  }
  queue = [];

  await Promise.all(batches.map(sendBatch));
};

/** Puts an event in the queue; it is sent within `ANALYTICS_FLUSH_MS`, when the batch is full or the page hides. */
export const queueAnalyticsEvent = (event: AnalyticsEventRecord) => {
  queue.push({ event, token: getToken() });
  // Leaving the page (or switching the tab) sends what waits: the timer would not get the chance
  stopWatchingPage ??= onPageHidden(flushAnalytics);
  if (queue.length >= ANALYTICS_BATCH_SIZE) {
    flushAnalytics();

    return;
  }

  flushTimer ??= setTimeout(flushAnalytics, ANALYTICS_FLUSH_MS);
};
