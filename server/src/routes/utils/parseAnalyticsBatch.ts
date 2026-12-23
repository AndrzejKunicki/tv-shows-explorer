import type { AnalyticsProps } from '#src/storage/analytics.ts';
import type { AnalyticsBatch } from '#src/tasks/recordAnalyticsEvents.ts';

type Parsed = { ok: true; value: AnalyticsBatch } | { ok: false; error: string };

export const MAX_BATCH_EVENTS = 50;
const MAX_PROPS = 12;
const MAX_TEXT_LENGTH = 200;
const NAME_PATTERN = /^[a-z][a-z_]{0,39}$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isSimpleValue = (value: unknown) =>
  value === null ||
  typeof value === 'boolean' ||
  (typeof value === 'number' && Number.isFinite(value)) ||
  (typeof value === 'string' && value.length <= MAX_TEXT_LENGTH);

const isSimpleRecord = (value: unknown, isValue: (item: unknown) => boolean) =>
  isRecord(value) && Object.keys(value).length <= MAX_PROPS && Object.values(value).every(isValue);

const isEvent = (value: unknown) =>
  isRecord(value) &&
  typeof value.name === 'string' &&
  NAME_PATTERN.test(value.name) &&
  typeof value.at === 'number' &&
  isSimpleRecord(value.props, isSimpleValue) &&
  isSimpleRecord(value.flags, (item) => typeof item === 'string' && item.length <= MAX_TEXT_LENGTH);

/**
 * Checks a batch of analytics events: a visitor id, the send time and up to 50 events, each a snake_case name
 * with a few simple values. Any event name is accepted: a new event needs no change on the server.
 */
export const parseAnalyticsBatch = (body: unknown): Parsed => {
  if (!isRecord(body) || typeof body.visitorId !== 'string' || !body.visitorId || body.visitorId.length > 64) {
    return { ok: false, error: 'The "visitorId" is required' };
  }
  if (typeof body.sentAt !== 'number' || !Array.isArray(body.events)) {
    return { ok: false, error: 'The batch needs "sentAt" and "events"' };
  }
  if (body.events.length > MAX_BATCH_EVENTS || !body.events.every(isEvent)) {
    return { ok: false, error: `Up to ${MAX_BATCH_EVENTS} events: a snake_case name, a time and simple props` };
  }

  const events = body.events as { name: string; at: number; props: AnalyticsProps; flags: Record<string, string> }[];

  return { ok: true, value: { visitorId: body.visitorId, sentAt: body.sentAt, events } };
};
