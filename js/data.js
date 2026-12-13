// Example campus content. Event times use the local time zone.
export const locations = [
  {
    name: 'Library',
    type: 'Library',
    description: 'Study spaces and research support.',
  },
  {
    name: 'Dining Hall',
    type: 'Dining',
    description: 'Meals and a place to meet.',
  },
  {
    name: 'Athletics Center',
    type: 'Athletics',
    description: 'Fitness and recreation facilities.',
  },
  {
    name: 'Student Center',
    type: 'Campus',
    description: 'Student services and gathering spaces.',
  },
];
export const events = [
  {
    title: 'Campus welcome fair',
    date: '2027-01-21T15:00:00',
    place: 'Student Center',
    description: 'Meet student organizations and discover campus life.',
  },
  {
    title: 'Study together',
    date: '2027-02-04T17:00:00',
    place: 'Library',
    description: 'Join a collaborative study session.',
  },
  {
    title: 'Recreation open house',
    date: '2027-02-18T16:00:00',
    place: 'Athletics Center',
    description: 'Explore campus recreation opportunities.',
  },
];
export function upcomingEvents() {
  return events
    .filter((event) => new Date(event.date) >= new Date())
    .sort((a, b) => a.date.localeCompare(b.date));
}
export function eventDate(event) {
  return new Date(event.date).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
export const resources = [
  {
    title: 'OpenStax textbooks',
    author: 'OpenStax',
    url: 'https://openstax.org/subjects',
  },
  {
    title: 'MIT OpenCourseWare',
    author: 'Massachusetts Institute of Technology',
    url: 'https://ocw.mit.edu/',
  },
  {
    title: 'Purdue Online Writing Lab',
    author: 'Purdue University',
    url: 'https://owl.purdue.edu/',
  },
];
