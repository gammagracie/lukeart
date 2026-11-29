// Collections data — add new collections/images here.
// Source: @sonyblockbuster_nyc (full-res pulls, Nov 2026).
const COLLECTIONS = [
  {
    slug: "people",
    title: "New York People",
    intro:
      "Nobody in New York is posing, and everybody is. These are the people the city " +
      "arranges in front of you for one second at a time — in windows, in sun, in their " +
      "own world — if you happen to be looking.",
    images: [
      { src: "images/luke-01.jpg", alt: "Shirtless man with a towel draped over his head standing in hard sun against graffiti-covered metal doors" },
      { src: "images/luke-02.jpg", alt: "Older man with a white mustache leaning out of a brick tenement window" },
    ],
  },
  {
    slug: "found",
    title: "Left Behind",
    intro:
      "Things the city puts down and forgets: a kid's bike under a note that says miss you, " +
      "a shopping bag face-down on the asphalt, a frame locked to a pole long after its " +
      "wheels went somewhere else. Still lifes nobody arranged.",
    images: [
      { src: "images/luke-03.jpg", alt: "Shopping bag printed with bodysuit figures lying on wet asphalt among fallen seed pods" },
      { src: "images/luke-06.jpg", alt: "Small pink and purple kids' bike with training wheels on a sidewalk below graffiti reading miss you" },
      { src: "images/luke-08.jpg", alt: "Stripped blue bicycle frame locked to a street pole among fallen autumn leaves" },
    ],
  },
  {
    slug: "cars",
    title: "Cars",
    intro:
      "Survivors. A Lincoln the color of the deli awning it parks under, a Porsche that " +
      "found the one streetlight that loves it. New York keeps a few of these around to " +
      "remind everyone what red is for.",
    images: [
      { src: "images/luke-07.jpg", alt: "Maroon 1970s Lincoln Continental parked on a wet street outside Sarge's Delicatessen" },
      { src: "images/luke-10.jpg", alt: "Red Porsche 944 parked at night in front of graffiti-covered shutters under the Jodamo sign" },
    ],
  },
  {
    slug: "city-light",
    title: "City Light",
    intro:
      "The city after the light gets strange: neon theology, a marquee heart in an empty " +
      "theater, the Empire State burning through weather, pigeons turning a plain brick " +
      "corner into an event. Light doing most of the talking.",
    images: [
      { src: "images/luke-04.jpg", alt: "Empty theater bathed in red light with a lit marquee heart hanging in front of velvet curtains" },
      { src: "images/luke-05.jpg", alt: "Empire State Building lit white at dusk between dark silhouetted buildings under heavy clouds" },
      { src: "images/luke-09.jpg", alt: "Red neon Jesus Saves cross glowing against a dark brick building at night" },
      { src: "images/luke-11.jpg", alt: "Flock of pigeons wheeling around the corner of a tan brick apartment building against blue sky" },
    ],
  },
];

// Full archive pulled from @sonyblockbuster (private account), newest first.
if (typeof ARCHIVE !== "undefined") {
  COLLECTIONS.push({
    slug: "archive",
    title: "Archive",
    intro:
      "Everything. Six hundred and eighty-six photographs from @sonyblockbuster, " +
      "newest first — the whole roll, uncurated. Start walking.",
    images: ARCHIVE.map((src) => ({ src, alt: "Photograph by Luke Mathews" })),
  });
}
