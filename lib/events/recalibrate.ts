/**
 * Recalibrate Leadership Summit 2027 landing page content.
 *
 * Edit this file to update speaker details, Day Two details and event facts.
 * Speaker photos are read from /public/img/recalibrate/speakers/*.jpg; the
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
  /** Public path for the portrait. Falls back to a monogram tile if missing. */
  image: string;
  initials: string;
  accent: RecalibrateAccent;
  /** Renders as the full-width feature card. */
  feature?: boolean;
}

export const RECALIBRATE_EVENT = {
  slug: "recalibrate-leadership-summit-2027",
  /** Canonical landing page URL (used on the flyer QR code). */
  href: "/events/recalibrate-leadership-summit-2027",
  /** Registration and check-in portal, kept separate from the landing page. */
  portalHref: "/events/portal/recalibrate-leadership-summit-2027",
  /** Unlisted check-in URL — not linked anywhere on the site. */
  checkinHref: "/checkin/recalibrate-2027",
  /** Direct link to the registration tab of the portal. */
  registerHref: "/events/portal/recalibrate-leadership-summit-2027?tab=registration",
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
} as const;

export const RECALIBRATE_PILLARS = [
  {
    icon: "faith",
    title: "Faith",
    text: "Return your convictions to true north and lead from a settled centre.",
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
    icon: "field",
    title: "Field",
    text: "Carry the vision into your place of influence and shape culture where you are.",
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
      "Hosts of the Recalibrate Leadership Summit, leading The Votage Church and helping lead The Winlos, a global media ministry impacting millions.",
    image: "",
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
    image: "/img/Blessed.webp",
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
      "Teacher of the Word and Global Lead Pastor of The New Church, raising a movement of people who shape culture through intentional discipleship.",
    image: "/img/shola.png",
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
      "The comedic persona of Obinna Harrison Ejimogu, using sharp, relatable skits to teach Christian values and reach a digital generation.",
    image: "/img/Godbackedguy.png",
    initials: "GB",
    accent: "sky",
  },
];

/**
 * Day Two content. Replace the copy below with the confirmed schedule when
 * available.
 */
export const RECALIBRATE_DAY_TWO = {
  titleLead: "The vision goes further",
  titleAccent: "on day two.",
  intro:
    "Day One sets the compass. Day Two walks the terrain. It is the practical room where what you heard becomes what you will do, a working session for leaders ready to build a vision that lasts.",
  checklist: [
    "Interactive workshops and practical labs",
    "A personal vision workbook to take home",
    "Accountability circles for the year ahead",
  ],
  statusNote:
    "Day Two schedule and venue details will be shared with registered attendees. Tick the Day Two box when you register and we will keep you posted.",
  items: [
    {
      icon: "lab",
      title: "Recalibrate Lab",
      text: "A guided workshop that turns the five arenas, faith, family, finances, friends and field, into a written, working plan.",
    },
    {
      icon: "circle",
      title: "Accountability Circles",
      text: "Meet the people you will walk with after the summit, a circle that checks in, prays and pushes you forward.",
    },
    {
      icon: "commissioning",
      title: "Commissioning",
      text: "A closing charge and prayer to send you out to execute your recalibrated vision with boldness.",
    },
  ],
} as const;
