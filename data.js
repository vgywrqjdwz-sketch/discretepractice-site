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
    "Meetings crowd my day, and email fills any moment left free. The drawing on the table waits, the painting stays on the easel, and ideas never quite get to develop. I am an artist and an academic administrator, and most weeks the two roles meet only as interruptions.",
    "Organizational psychologists have a name for what this does: attention residue. When you leave one task for another, part of your attention stays behind, still circling the meeting you just left while you try to begin something else. In a single day I may need to address a dozen issues, each one thoughtfully. The exhaustion is intellectual, and that is the tax: each crossing costs something, and the cost is rarely written down.",
    "This page writes it down. Each row is one working week: what interrupted it, what was made anyway, and the stretches when nothing was made at all. The grey rows are not empty. They are weeks given to other people, to students, colleagues and an institution I believe in and am also a small part of.",
    "Where does that work go? Where does the art go when it is not made? This record does not answer. It keeps count."
  ],

  // Statement on the Shadow Practice page, one string per paragraph.
  shadowText: [
    "Shadow Practice began with a mouse jiggler, a small device that keeps a computer’s cursor moving so an absent worker still looks busy to the boss. It is a machine for performing work. It made me think of the watcher I carry as an artist: a conscience that never logs off, always asking why I am not in the studio.",
    "So I turned the idea around. Instead of faking work for the institution, Shadow Practice makes art from the work I actually do for it. Every working day, while I answer email, a drawing is made mechanically beside me. In a sense it is my own mouse jiggler, built not for my employer but for the watcher inside.",
    "The project takes up Sol LeWitt’s proposition that “the idea becomes a machine that makes the art.” Two sets of rules shape it: the ones I write for the machine, and the ones by which an institution moves a request toward a decision. A keystroke moves the pencil, a pause breaks the line, and each message drifts toward whoever can take the next step. After each send I rate the message from constrained to expressive: constraint pulls the line tight, and expression lets it open and wander. It is drawing in an expanded field, where the line begins in the rhythm of typing and takes its shape from the relationships the work moves through.",
    "It never reads what I write.",
    "The administrative work disappears into the institution. This is what stays."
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
      spec: "Mechanically drawn, ink on paper / one portrait sheet per working day",
      text: "A drawing made mechanically beside me each working day while I answer email. Marks drift up, across or down with the direction of address, and tighten or open with how constrained each message felt. My own mouse jiggler, built not for my employer but for the watcher inside."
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
      spec: "Mechanically drawn, ink on paper / study",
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
