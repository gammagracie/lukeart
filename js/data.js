// Collections data — add new collections/images here.
// Source: @sonyblockbuster_nyc (full-res pulls, Nov 2026).
const COLLECTIONS = [
  {
    slug: "people",
    title: "City Folks",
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
    title: "Wheels",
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
    title: "City Lights",
    intro:
      "The city after the light gets strange: neon theology, a marquee heart in an empty " +
      "theater, the Empire State burning through weather, pigeons turning a plain brick " +
      "corner into an event. Light doing most of the talking.",
    images: [
      { src: "images/luke-04.jpg", alt: "Empty theater bathed in red light with a lit marquee heart hanging in front of velvet curtains" },
      { src: "images/luke-05.jpg", alt: "Empire State Building lit white at dusk between dark silhouetted buildings under heavy clouds" },
      { src: "images/luke-09.jpg", alt: "Red neon Jesus Saves cross glowing against a dark brick building at night" },
    ],
  },
  {
    slug: "wild",
    title: "Wild",
    intro:
      "Nature keeps a New York office. Pigeons running the sky, a gecko on the glass, " +
      "ants on their deadline, a peacock showing off like it invented color. The wild " +
      "stuff that lives here too — and the water and weather at the edges of the city.",
    images: [
      { src: "images/luke-11.jpg", alt: "Flock of pigeons wheeling around the corner of a tan brick apartment building against blue sky" },
      { src: "images/archive/sb-0050.jpg", alt: "Scattered flock of birds in a deep blue sky above a building edge" },
      { src: "images/archive/sb-0341.jpg", alt: "Large flock of birds lifting off bare branches into a pale sky" },
      { src: "images/archive/sb-0084.jpg", alt: "Row of birds perched along a wire against dramatic clouds" },
      { src: "images/archive/sb-0666.jpg", alt: "Small birds scattered across a clear blue sky" },
      { src: "images/archive/sb-0538.jpg", alt: "Seagulls standing around a parking lot" },
      { src: "images/archive/sb-0105.jpg", alt: "Seagulls crowding a boardwalk bench" },
      { src: "images/archive/sb-0545.jpg", alt: "Peacock in full iridescent color" },
      { src: "images/archive/sb-0110.jpg", alt: "Pale gecko seen through glass" },
      { src: "images/archive/sb-0382.jpg", alt: "Horseshoe crab held up at night" },
      { src: "images/archive/sb-0428.jpg", alt: "Red dragonfly resting on ivy leaves" },
      { src: "images/archive/sb-0426.jpg", alt: "Swarm of ants crossing a pale green surface" },
      { src: "images/archive/sb-0373.jpg", alt: "Insect on a bed of weathered green leaves" },
      { src: "images/archive/sb-0251.jpg", alt: "Cluster of pink and yellow wildflowers" },
      { src: "images/archive/sb-0561.jpg", alt: "Tulip beds in full bloom under a flowering tree" },
      { src: "images/archive/sb-0217.jpg", alt: "Dense ginkgo leaves filling the frame" },
      { src: "images/archive/sb-0323.jpg", alt: "Old tire overgrown with bright green leaves" },
      { src: "images/archive/sb-0332.jpg", alt: "Purple flower bud tucked into ivy and fallen leaves" },
      { src: "images/archive/sb-0048.jpg", alt: "Single red leaf on gray sidewalk" },
      { src: "images/archive/sb-0196.jpg", alt: "Lone tall tree against moody clouds" },
      { src: "images/archive/sb-0449.jpg", alt: "Wisps of cirrus cloud in a deep blue sky" },
      { src: "images/archive/sb-0448.jpg", alt: "Open ocean meeting sky" },
      { src: "images/archive/sb-0683.jpg", alt: "Churning white surf at the shoreline" },
      { src: "images/archive/sb-0037.jpg", alt: "Sunset burning over a dark marsh horizon" },
      { src: "images/archive/sb-0360.jpg", alt: "Red sun setting over still marsh water" },
      { src: "images/archive/sb-0072.jpg", alt: "Golden sunset over an empty beach and distant pier" },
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
