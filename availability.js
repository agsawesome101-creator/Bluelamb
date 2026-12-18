// YOUR HOURS. The booking form only shows the days and times you put here.
// Easiest way to change this: open hours-editor.html (or
// bluelambdetailing.com/hours-editor.html), set your hours, hit Save to website.
//
// Times look like '9:00 AM' or '3:30 PM' (use :00 or :30).
// A day you don't work: null
// Two blocks in one day: [['9:00 AM', '12:00 PM'], ['3:00 PM', '6:00 PM']]
// The second time is the latest start time you'll take.

window.AVAILABILITY = {
  hours: {
    Sun: ['8:00 AM', '6:00 PM'],
    Mon: ['8:00 AM', '6:00 PM'],
    Tue: ['8:00 AM', '6:00 PM'],
    Wed: ['8:00 AM', '6:00 PM'],
    Thu: ['8:00 AM', '6:00 PM'],
    Fri: ['8:00 AM', '6:00 PM'],
    Sat: ['8:00 AM', '6:00 PM'],
  },

  // Dates you can't work. Example: daysOff: ['2026-12-25', '2026-12-31'],
  daysOff: [],

  // Different hours for one date. These beat the weekly hours.
  // Example: specialDays: { '2026-12-27': ['10:00 AM', '2:00 PM'] },
  specialDays: {},

  // How many days ahead people can book
  daysAhead: 30,
};
