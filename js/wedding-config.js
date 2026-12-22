/**
 * =====================================================================
 *  SHUBH VIVAH — Editable Wedding Invitation Configuration
 * =====================================================================
 *  Currently populated with placeholder details matching the reference
 *  template. Edit any text, date, phone number, map link, event, photo,
 *  or music path below to personalize your entire invitation in minutes.
 */
window.WEDDING_CONFIG = {
  previewBanner: "SHUBH VIVAH · RAJAT & KRUPALI",
  invocation: "॥ श्री गणेशाय नमः ॥",
  brandTitle: "Shubh Vivah",

  couple: {
    groomFirst: "Rajat",
    brideFirst: "Krupali",
    displayTitle: "Rajat & Krupali",
    tagline: "THE WEDDING OF",
    blessingsLead: "With the blessings of our elders",
    sectionTitle: "Meet the Couple",
    groom: {
      role: "The Groom",
      fullName: "Rajat Mandewala",
      parents: "Son of Rajnikant Bhai Mandewala & Rashmika Ben Mandewala",
      photo: "assets/groom-photo.jpg"
    },
    bride: {
      role: "The Bride",
      fullName: "Krupali Gohil",
      parents: "Daughter of Late Hemant Bhai Gohil & Champa Ben Gohil",
      photo: "assets/bride-photo.jpg"
    },
    gatewayImage: "assets/gateway-desktop.jpg",
    heroImage: "assets/hero-palace.jpg"
  },

  weddingDate: {
    /** ISO target timestamp for the live countdown (local IST wedding time). */
    isoTarget: "2027-02-02T14:00:00+05:30",
    bannerDate: "TUESDAY, 2 FEBRUARY 2027",
    bannerVenue: "SHREE SWAMINARAYAN GURUKUL HALL",
    shortDate: "2 February 2027",
    timeLabel: "Muhurat: 2:00 PM to 4:00 PM",
    calendarTitle: "Shubh Vivah — Rajat & Krupali",
    calendarDescription: "Join us to celebrate the wedding of Rajat Mandewala & Krupali Gohil.",
    calendarLocation: "Shree Swaminarayan Gurukul Hall, Opp: HDFC Bank, Sarigam Road, Bhilad West",
    calendarStartUTC: "20270202T083000Z",
    calendarEndUTC: "20270202T103000Z"
  },

  scratchCard: {
    title: "Save the Date",
    subtitle: "A royal celebration awaits",
    headline: "We're Getting Married!",
    date: "2 February 2027",
    time: "Muhurat: 2:00 PM to 4:00 PM",
    note: "Save the date and join us in celebration"
  },

  family: {
    lead: "With love and blessings",
    title: "Our Family",
    groomSideTitle: "The Groom's Family",
    groomSide: [
      { role: "Father of the Groom", name: "Rajnikant Bhai Mandewala", gender: "male", photo: "assets/groom-father.jpg" },
      { role: "Mother of the Groom", name: "Rashmika Ben Mandewala", gender: "female", photo: "assets/groom-mother.jpg" }
    ],
    brideSideTitle: "The Bride's Family",
    brideSide: [
      { role: "Father of the Bride", name: "Late Hemant Bhai Gohil", gender: "male", photo: "assets/bride-father.jpg" },
      { role: "Mother of the Bride", name: "Champa Ben Gohil", gender: "female", photo: "assets/bride-mother.jpg" }
    ]
  },

  eventsSection: {
    lead: "Sacred Rituals & Celebrations",
    title: "Wedding Events & Festivities",
    events: [
      {
        id: "bhojan",
        badge: "EVENT 01",
        plaqueTitle: "BHOJAN",
        plaqueSubtitle: "SAMARAMBH",
        title: "Wedding Feast (Bhojan Samarambh)",
        dateFull: "Tuesday, 2 February 2027",
        dateShort: "2 FEB 2027",
        timeLabel: "TIME:",
        time: "1:00 PM to 3:00 PM",
        venueName: "Shree Swaminarayan Gurukul Hall",
        venueAddress: "Opp: HDFC Bank, Sarigam Road, Bhilad West",
        mapsUrl: "https://maps.app.goo.gl/WHr4p38u6HffvGU27",
        note: "",
        accent: "#5A3586",
        tint: "#EFE7F8",
        icon: "utensils"
      },
      {
        id: "wedding",
        badge: "EVENT 02",
        plaqueTitle: "WEDDING",
        plaqueSubtitle: "CEREMONY",
        title: "Wedding Ceremony",
        dateFull: "Tuesday, 2 February 2027",
        dateShort: "2 FEB 2027",
        timeLabel: "MUHURAT:",
        time: "2:00 PM to 4:00 PM",
        venueName: "Shree Swaminarayan Gurukul Hall",
        venueAddress: "Opp: HDFC Bank, Sarigam Road, Bhilad West",
        mapsUrl: "https://maps.app.goo.gl/WHr4p38u6HffvGU27",
        note: "",
        accent: "#9E2125",
        tint: "#F9E5E3",
        icon: "ring"
      }
    ]
  },

  venue: {
    lead: "Where hearts unite",
    title: "The Venue",
    joinLead: "Join us at",
    name: "SHREE SWAMINARAYAN GURUKUL HALL",
    address: "Opp: HDFC Bank, Sarigam Road, Bhilad West",
    date: "Tuesday, 2 February 2027",
    time: "Muhurat: 2:00 PM to 4:00 PM",
    directionsLabel: "GET DIRECTIONS",
    directionsUrl: "https://maps.app.goo.gl/WHr4p38u6HffvGU27",
    mapEmbedUrl: "https://maps.google.com/maps?q=20.278319,72.883407&z=16&output=embed"
  },

  footer: {
    blessing: "We await your gracious presence",
    hashtag: "#RajatWedsKrupali",
    credit: "Crafted with love for a royal celebration"
  },

  music: {
    /** Plays assets/music.mp3 on Open Invitation; falls back to soft ambient synth if unavailable. */
    src: "assets/music.mp3",
    label: "Music"
  },

  /** Cloudflare D1 Guest Tracker Worker API URL (leave empty to disable view logging). */
  trackerApiUrl: "https://rajat-krupali-tracker.rajatmandewala9.workers.dev"
};
