// Discrete Practice: all site content lives in this one file.
// To add something, copy an entry, change it, and save.
// Text in [square brackets] is a placeholder still to be filled in.

window.SITE = {
  name: "Discrete Practice",
  contact: "[contact email]",
  instagram: "", // e.g. "https://www.instagram.com/yourname/"

  // Attention Residue: the text at the top of the home page, one paragraph per line.
  residueSubtitle: "the context switching tax, week by week",
  residueText: [
    "When you leave one task for another, part of your attention stays behind. Organizational psychologists call this attention residue: the thoughts that keep circling the meeting you just left while you try to begin something else.",
    "I am an artist and an academic administrator. Most weeks the two roles meet only as interruptions. Meetings crowd the day, and email fills any moment left free. The drawing on the table waits, the painting stays on the easel, and ideas never quite get to develop. Moving between the two is never free. In a single day I may need to address a dozen issues, each one thoughtfully. The exhaustion is intellectual, and that is the tax: each crossing costs something, and the cost is rarely written down.",
    "This page writes it down. Each row is one working week: what interrupted it, what was made anyway, and the stretches when nothing was made at all. The grey rows are not empty. They are weeks given to other people, to students, colleagues and an institution I believe in and am also a small part of.",
    "Where does that work go? Where does the art go when it is not made? This record does not answer. It keeps count."
  ],

  // The daily email drawings, one per working day. Newest can go anywhere: the site sorts by date.
  // emails / up / across / down are optional counts shown under each sheet.
  seriesStart: "2026-12-15",
  sheets: [
    { date: "2026-12-15", img: "img/sheets/2026-12-15.jpg", note: "test sheet: issue layout" },
    { date: "2026-12-16", img: "img/sheets/2026-12-16.jpg", note: "test sheet: spiral" },
    { date: "2026-12-17", img: "img/sheets/2026-12-17.jpg", note: "test sheet: up / across / down" }
  ],

  // Every work, series and text in the index. "no" is the index number.
  // kind: "Text", "Drawing series", "Drawing", "Painting" or "Sculptural object".
  // made: date made (YYYY-MM-DD or YYYY-MM), used to place the work on the timeline.
  works: [
    {
      no: "014", title: "Shadow Practice", kind: "Drawing series", year: "2026–", made: "2026-12-15",
      page: "email-drawings.html", ongoing: true,
      spec: "Plotter drawing, ink on paper / one portrait sheet per working day",
      text: "Each sheet is drawn live from one day of administrative email. Marks drift up, across or down with the direction of address, and tighten or open with how constrained each reply felt at the moment of sending. The series grows by one sheet every working day. [Your own words here.]"
    },
    {
      no: "013", title: "Bureaucratic Realism (excerpt)", kind: "Text", year: "2026", made: "[YYYY-MM]",
      spec: "Essay excerpt / [word count] words",
      text: "[One or two lines introducing the essay.]",
      body: [
        "[First paragraph of the excerpt.]",
        "[Second paragraph. Each paragraph goes in its own quotes, followed by a comma.]"
      ]
    },
    {
      no: "012", title: "Typing Gestures", kind: "Drawing series", year: "2026", made: "2026-12-15",
      spec: "Plotter drawing, ink on paper / study",
      text: "A vocabulary of marks for typing: a space becomes a curve, a return lifts the pen, a delete reverses and crosses out, a pause leaves a dotted line.",
      images: [ { src: "img/works/012-01.jpg", caption: "Study sheet, 2026" } ]
    }
    // Example of a painting (remove the two slashes at the start of each line to use it):
    // ,{ no: "011", title: "[Title]", kind: "Painting", year: "[Year]", made: "[YYYY-MM]",
    //    spec: "[Materials] / [height × width] cm", text: "[Two or three sentences.]",
    //    images: [ { src: "img/works/011-01.jpg", caption: "" } ] }
  ],

  // The timeline, newest first. Three kinds of row:
  //   week:   a working week, with its interruptions (one line each)
  //   gap:    a stretch with no studio time
  //   marker: a turning point
  // Email drawings and works appear in their week automatically, from their dates.
  timeline: [
    { type: "week", start: "2026-12-14", interruptions: ["[Interruption from your calendar, e.g. committee meeting, Tue 9:00–11:30]"] },
    { type: "marker", date: "2026-12-15", text: "Shadow Practice begins: each working day's email is drawn by the plotter as it happens." },
    { type: "week", start: "2026-12-07", interruptions: ["[Interruption]"] },
    { type: "gap", from: "[start date]", to: "[end date]", text: "No studio time. [What took these weeks]" }
  ]
};
