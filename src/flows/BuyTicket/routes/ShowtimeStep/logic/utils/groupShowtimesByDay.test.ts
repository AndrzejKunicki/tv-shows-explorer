import { groupShowtimesByDay } from './groupShowtimesByDay';

const at = (date: string, time: string) => ({ id: `${date}T${time}`, date, time, startsAt: 0 });

it('puts the showtimes of one day together, keeping their order', () => {
  const days = groupShowtimesByDay([at('2030-01-07', '19:30'), at('2030-01-07', '22:30'), at('2030-01-08', '15:00')]);

  expect(days).toEqual([
    { date: '2030-01-07', label: 'Mon, 7 Jan', showtimes: [at('2030-01-07', '19:30'), at('2030-01-07', '22:30')] },
    { date: '2030-01-08', label: 'Tue, 8 Jan', showtimes: [at('2030-01-08', '15:00')] },
  ]);
});

it('gives no days without showtimes', () => {
  expect(groupShowtimesByDay([])).toEqual([]);
});
