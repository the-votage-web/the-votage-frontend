/**
 * Recalibrate Leadership Summit 2027 — landing page content.
 *
 * Edit this file to update speaker bios, Day Two details and event facts.
 * Speaker photos are read from /public/img/recalibrate/speakers/*.jpg — the
 * page falls back to a designed monogram tile until a photo is present.
 */

export type RecalibrateAccent = "lime" | "orange" | "sky" | "yellow";

export type RecalibrateSpeakerIcon = "hosts" | "work" | "word" | "comedy";

export interface RecalibrateSpeaker {
  id: string;
  icon: RecalibrateSpeakerIcon;
  name: string;
  /** Card tag, e.g. "Speaker" or "Hosts". */
  tag: string;
  role: string;
  shortBio: string;
  longBio: string[];
  highlights: string[];
  /** Public path for the portrait. Falls back to a monogram tile if missing. */
  image: string;
  initials: string;
  accent: RecalibrateAccent;
  /** Renders as the full-width feature card. */
  feature?: boolean;
}

export const RECALIBRATE_EVENT = {
  slug: "recalibrate-leadership-summit-2027",
  name: "Recalibrate Leadership Summit 2027",
  theme: "Building a vision that lasts",
  /** 8:00 AM Lagos (UTC+1) on 9 January 2027. */
  dateISO: "2027-01-09T07:00:00Z",
  dateLabel: "Saturday, 9 January 2027",
  dateShort: "09 Jan 2027",
  timeLabel: "8:00 AM prompt",
  venueName: "The Winlos Centre",
  venueAddress: "By Ascend School, Airport Road Extension, Benin City",
  venueFull:
    "The Winlos Centre, By Ascend School, Airport Road Extension, Benin City, Edo State, Nigeria",
  enquiriesPhone: "07069701744",
  enquiriesLabel: "070 6970 1744",
  flyerSrc: "/img/recalibrate.png",
  registerHref: "/events/recalibrate-leadership-summit-2027?tab=registration",
  portalHref: "/events/recalibrate-leadership-summit-2027",
} as const;

export const RECALIBRATE_PILLARS = [
  {
    icon: "faith",
    title: "Faith",
    text: "Return your convictions to true north — and lead from a settled centre.",
  },
  {
    icon: "family",
    title: "Family",
    text: "Lead your home with intention, presence and a vision your children can follow.",
  },
  {
    icon: "finances",
    title: "Finances",
    text: "Steward resources with clarity, wisdom and a plan that outlives the moment.",
  },
  {
    icon: "friends",
    title: "Friends",
    text: "Build relationships that sharpen, challenge and sustain you for the long haul.",
  },
  {
    icon: "fitness",
    title: "Fitness",
    text: "Steward your body as a vessel for the work and the years ahead.",
  },
  {
    icon: "field",
    title: "Field",
    text: "Carry the vision into your place of influence — and shape culture where you are.",
  },
] as const;

export const RECALIBRATE_SPEAKERS: RecalibrateSpeaker[] = [
  {
    id: "ohis-anwinli-ojeikere",
    icon: "hosts",
    name: "Ohis & Anwinli Ojeikere",
    tag: "Hosts",
    role: "The Votage Church · Co-founders, The Winlos",
    shortBio:
      "Hosts of the Recalibrate Leadership Summit — leading The Votage Church and co-leading The Winlos, a global media ministry impacting millions.",
    longBio: [
      "Rev. Ohis Ojeikere is a seasoned teacher and visionary with an apostolic mandate to reach this generation. From leading children's ministry at age 13 to serving as an RCCG Youth Pastor, his life has been defined by a deep commitment to the Great Commission. In 2013 he co-founded The Winlos, and in 2018 he founded The Votage Church to bridge digital reach with spiritual depth.",
      "Pastor Anwinli Ojeikere is a gifted minister and prayer catalyst dedicated to helping believers fulfil their divine purpose. A pillar of The Votage and co-visionary of The Winlos, she is the convener of the Refresh Miracle Service and Refresh Morning Prayers, hosting a daily global altar at 5:00 AM. Her ministry emphasises New Creation realities and spiritual growth.",
    ],
    highlights: ["Hosts", "The Winlos", "The Votage"],
    image: "/img/recalibrate/speakers/ohis-anwinli-ojeikere.jpg",
    initials: "O&A",
    accent: "yellow",
    feature: true,
  },
  {
    id: "blessed-uzochikwa",
    icon: "work",
    name: "Pastor Blessed Uzochikwa",
    tag: "Speaker",
    role: "Pastor & IT Professional · The Waterbrook Church",
    shortBio:
      "A pastor, IT professional and media personality who helps people live out their faith with clarity and conviction in everyday life.",
    longBio: [
      "Pastor Blessed Uzochikwa, fondly called Pastor Blessed, is a Nigerian pastor, evangelist and IT professional. He hails from Delta State and serves at The Waterbrook Church in Lekki, Lagos.",
      "Known for his warm, down-to-earth teaching, he speaks to the intersection of faith and everyday life — showing believers how to think clearly, work excellently and lead faithfully wherever God has placed them.",
    ],
    highlights: ["Faith & work", "Leadership", "Practical living"],
    image: "/img/recalibrate/speakers/blessed-uzochikwa.jpg",
    initials: "BU",
    accent: "lime",
  },
  {
    id: "shola-okodugha",
    icon: "word",
    name: "Pst. Shola Okodugha",
    tag: "Speaker",
    role: "Global Lead Pastor · The New Church",
    shortBio:
      "Teacher of the Word and Global Lead Pastor of The New Church — raising a movement of people who shape culture through intentional discipleship.",
    longBio: [
      "Pastor Shola Okodugha is the Global Lead Pastor of The New Church. His ministry carries a clear assignment: to equip and raise people who are result-oriented, spirit-led, word-rooted, prayer-driven and kingdom-conscious.",
      "Through weekly teaching and The Soil and The Seed podcast, he helps believers go deeper in faith and step into their God-given purpose with intentionality.",
    ],
    highlights: ["Discipleship", "Faith", "Culture-shaping"],
    image: "/img/recalibrate/speakers/shola-okodugha.jpg",
    initials: "SO",
    accent: "orange",
  },
  {
    id: "god-backed-guy",
    icon: "comedy",
    name: "God Backed Guy",
    tag: "Speaker",
    role: "Comedian & Content Creator · Obinna Harrison Ejimogu",
    shortBio:
      "The comedic persona of Obinna Harrison Ejimogu — using sharp, relatable skits to teach Christian values and reach a digital generation.",
    longBio: [
      "Obinna Harrison Ejimogu, better known as God Backed Guy, is a Nigerian content creator and comedian whose skits have won a large following across TikTok and beyond.",
      "His gift is making truth memorable: short, funny, spirit-filled stories that remind a generation that God is on their side — and that faith belongs in everyday life.",
    ],
    highlights: ["Storytelling", "Comedy", "Faith in culture"],
    image: "/img/recalibrate/speakers/god-backed-guy.jpg",
    initials: "GB",
    accent: "sky",
  },
];

/**
 * Day Two content — drafted from the registration question "Will you attend
 * Day 2?". Replace the copy below with the confirmed schedule when available.
 */
export const RECALIBRATE_DAY_TWO = {
  titleLead: "The vision goes further",
  titleAccent: "on day two.",
  intro:
    "Day One sets the compass. Day Two walks the terrain. It is the practical, hands-on room where what you heard becomes what you will do — a working session for leaders ready to build a vision that lasts.",
  checklist: [
    "Interactive workshops and practical labs",
    "Small-group roundtables with the summit speakers",
    "A personal vision workbook to take home",
    "Accountability circles for the year ahead",
  ],
  statusNote:
    "Day Two schedule and venue details will be shared with registered attendees. Tick the Day Two box when you register and we will keep you posted.",
  items: [
    {
      icon: "lab",
      title: "Recalibrate Lab",
      text: "A guided workshop that turns the six arenas — faith, family, finances, friends, fitness and field — into a written, working plan.",
    },
    {
      icon: "roundtable",
      title: "Speaker Roundtables",
      text: "Small-group conversations where you can ask the questions that matter for your life, work and leadership.",
    },
    {
      icon: "circle",
      title: "Accountability Circles",
      text: "Meet the people you will walk with after the summit — a circle that checks in, prays and pushes you forward.",
    },
    {
      icon: "commissioning",
      title: "Commissioning",
      text: "A closing charge and prayer to send you out to execute your recalibrated vision with boldness.",
    },
  ],
} as const;
