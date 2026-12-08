// My reading log. The reading page (reading.html) builds everything from this file.
//
// books: one line per book. pages = the book's last page.
// sessions: one line per reading session, oldest first:
//   the book, the day, how many minutes I read, and the page I got to.
// A book counts as finished when a session reaches its last page.
// To start a book before logging any pages, give it a started date, e.g. started: "2026-12-08".
window.READING_LOG = {
  books: [
    { id: "morrie", title: "Tuesdays with Morrie", author: "Mitch Albom", pages: 201 },
    { id: "independence", title: "Independence", author: "Chitra Banerjee Divakaruni", pages: 286, started: "2026-12-08" },
  ],
  sessions: [
    { book: "morrie", date: "2026-12-03", minutes: 30, page: 40 },
    { book: "morrie", date: "2026-12-04", minutes: 30, page: 79 },
    { book: "morrie", date: "2026-12-06", minutes: 15, page: 97 },
    { book: "morrie", date: "2026-12-07", minutes: 30, page: 129 },
    { book: "morrie", date: "2026-12-07", minutes: 20, page: 140 },
    { book: "morrie", date: "2026-12-08", minutes: 20, page: 163 },
    { book: "morrie", date: "2026-12-08", minutes: 40, page: 201 },
  ],
};
