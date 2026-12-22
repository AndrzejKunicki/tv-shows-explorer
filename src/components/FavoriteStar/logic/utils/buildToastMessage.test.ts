import { SESSION_ENDED } from '@src/tasks/endSession';
import { buildToastMessage } from './buildToastMessage';

describe('buildToastMessage', () => {
  it('tells what happened to the show', () => {
    expect(buildToastMessage('Lost', { data: true })).toBe('"Lost" added to favorites');
    expect(buildToastMessage('Lost', { data: false })).toBe('"Lost" removed from favorites');
  });

  it('tells about a failure and an ended session', () => {
    expect(buildToastMessage('Lost', { error: 'API error: 502' })).toBe('Could not update favorites: API error: 502');
    expect(buildToastMessage('Lost', { error: SESSION_ENDED })).toBe('Your session has ended. Log in again');
  });
});
