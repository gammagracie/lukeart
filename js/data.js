// Collections data — add new collections/images here.
// Source: @sonyblockbuster_nyc (full-res pulls, Nov 2026).
const COLLECTIONS = [
  {
    slug: "people",
    title: "CITY FOLKS",
    intro:
      "Unposed and natural, going about life — observing, being observed, forgotten " +
      "and memorable. Standing, sitting, flexing, busy, bored, oblivious, " +
      "self-obsessed, caring. These are the people the city arranged in front of you " +
      "for one second at a time — in windows, in sun, in their own world — if you " +
      "happen to be looking.",
    images: [
      { src: "images/luke-01.jpg", alt: "Shirtless man with a towel draped over his head standing in hard sun against graffiti-covered metal doors" },
      { src: "images/luke-02.jpg", alt: "Older man with a white mustache leaning out of a brick tenement window" },
      { src: "images/picks/lp-0013.jpg", alt: "Old man in a pinstripe jacket sitting at an outdoor table with an iced drink" },
      { src: "images/picks/lp-0065.jpg", alt: "Man in a plaid coat studying the shelves outside a corner bodega" },
      { src: "images/picks/lp-0165.jpg", alt: "Sneakered feet mid-jump above a Midtown sidewalk" },
      { src: "images/picks/lp-0169.jpg", alt: "Three people sharing a bench on the sidewalk, cane and all" },
      { src: "images/picks/lp-1058.jpg", alt: "Two men outside the green doors of an Off-Track Betting parlor" },
      { src: "images/picks/lp-1118.jpg", alt: "Man with a cane resting at the edge of a granite fountain" },
      { src: "images/picks/lp-1123.jpg", alt: "Man on a phone and an older woman passing a vitamin shop window" },
      { src: "images/picks/lp-1124.jpg", alt: "Someone sitting inside the red LOVE sculpture's shadow" },
      { src: "images/picks/lp-1131.jpg", alt: "Shoeshine man bent over his customer's shoes" },
      { src: "images/picks/lp-1234.jpg", alt: "Office workers scattered along a fountain plaza wall at lunch" },
      { src: "images/picks/lp-1381.jpg", alt: "Two figures in saffron yellow and deep red robes talking at night" },
      { src: "images/picks/lp-1432.jpg", alt: "Man reading a newspaper against a wall while summer foot traffic passes" },
      // origin: dropped 2026-11-30 as 7.jpg, 11.jpg, 12.jpg, 13.jpg, 14.jpg (no EXIF)
      { src: "images/picks/drop-07.jpg", origin: "7.jpg", alt: "Vendor on a crate reaching up through his racks of printed pants" },
      { src: "images/picks/drop-11.jpg", origin: "11.jpg", alt: "Shopper in a flowing dress crossing Fifth Avenue with her bags in gold light" },
      { src: "images/picks/drop-12.jpg", origin: "12.jpg", alt: "Man in a red shirt and flip-flops striding past the H&M corner" },
      { src: "images/picks/drop-13.jpg", origin: "13.jpg", alt: "Shirt-and-tie man checking his phone beside a green trash can on Fifth" },
      { src: "images/picks/drop-14.jpg", origin: "14.jpg", alt: "Summer crowd breaking around a woman in a sundress at the A|X corner" },
      // origin: dropped 2026-12-01 as 18.jpg, 24.jpg, 34.jpg (no EXIF)
      { src: "images/picks/drop-18.jpg", origin: "18.jpg", alt: "Tailor-shop window still life while a red dress blurs past outside" },
      { src: "images/picks/drop-24.jpg", origin: "24.jpg", alt: "Smiling man in sunglasses carrying a bag of roses on First Avenue" },
      { src: "images/picks/drop-34.jpg", origin: "34.jpg", alt: "Man in a gunmetal suit and bright blue shoes waiting with his camo bag" },
      // origin: dropped 2026-12-01 as 49.jpg, 50.jpg (no EXIF)
      { src: "images/picks/drop-50.jpg", origin: "50.jpg", alt: "Diane Keaton in her hat laughing beside a truck's liftgate at the light" },
      { src: "images/picks/drop-56.jpg", origin: "WhatsApp Image 2026-11-22 at 22.04.02.jpeg", alt: "Man asleep below a striped wave mural as a pigeon crosses the paint" },
      { src: "images/picks/drop-85.jpg", origin: "PHOTO-2026-10-12-14-40-45.jpg", alt: "Bearded man in blue mid-stride along an empty strip-mall sidewalk" },
      { src: "images/picks/mw-01.jpg", origin: "mewe-img-1668723933596.jpg", alt: "Man leaning on a white wall under PARKING IN THE REAR, wheelchair beside him" },
      { src: "images/picks/mw-08.jpg", origin: "mewe-img-1668723960269.jpg", alt: "Passerby bent over a street-photography banner on a park fence" },
      { src: "images/picks/mw-10.jpg", origin: "mewe-img-1668723967403.jpg", alt: "Man wrapped in a fringed blanket smoking against a dark storefront" },
      { src: "images/picks/mw-11.jpg", origin: "mewe-img-1668723969968.jpg", alt: "Man stretched out asleep on sunlit granite church steps" },
    ],
  },
  {
    slug: "found",
    title: "LEFT BEHIND",
    intro:
      "Dropped, dumped, locked up, left out, missed and never missed. A kid's bike under " +
      "a note that says miss you, mannequin legs in trash bags, one orange shopping cart " +
      "in an empty lot. These are the still lifes nobody arranged — things the city put " +
      "down and never came back for.",
    images: [
      { src: "images/luke-03.jpg", alt: "Shopping bag printed with bodysuit figures lying on wet asphalt among fallen seed pods" },
      { src: "images/luke-06.jpg", alt: "Small pink and purple kids' bike with training wheels on a sidewalk below graffiti reading miss you" },
      { src: "images/luke-08.jpg", alt: "Stripped blue bicycle frame locked to a street pole among fallen autumn leaves" },
      { src: "images/picks/lp-0127.jpg", alt: "Window full of wigged mannequin heads watching the street" },
      { src: "images/picks/lp-0171.jpg", alt: "Locked gate tagged BOMB with a stripped bike and confetti of trash" },
      { src: "images/picks/lp-0276.jpg", alt: "Mannequin legs sticking out of black trash bags on a corner" },
      { src: "images/picks/lp-1029.jpg", alt: "Doll's face peering out from behind a security grate" },
      { src: "images/picks/lp-1052.jpg", alt: "Bare mannequin legs lashed to an iron fence in trash bags" },
      { src: "images/picks/lp-1438.jpg", alt: "One orange shopping cart alone in an empty parking lot" },
      { src: "images/picks/drop-57.jpg", origin: "WhatsApp Image 2026-11-22 at 22.18.07.jpeg", alt: "Inflatable doll holding a gold frame inside orange construction netting" },
      { src: "images/picks/drop-61.jpg", origin: "PHOTO-2026-11-05-21-02-44.jpg", alt: "Bank of battered lobby mailboxes hanging open under the house rules" },
      { src: "images/picks/drop-131.jpg", origin: "131.jpg", alt: "Fridge magnets spelling EMMA JUST FARTED ON LIVE TV" },
      { src: "images/picks/drop-134.jpg", origin: "134.jpg", alt: "Gallon of orange drink left at the base of a tagged lamppost" },
      { src: "images/picks/mw-09.jpg", origin: "mewe-img-1668723963070.jpg", alt: "Thrift-shelf lineup: carved cat, Polish doll, St. Jude and a pelican" },
    ],
  },
  {
    slug: "cars",
    title: "WHEELS",
    tags: "cars car truck trucks van vans vehicle",
    intro:
      "Parked, polished, dented, bombed in graffiti, loved past all reason. Chrome and " +
      "rust, fins and wire wheels, a Lincoln the color of the deli awning it parks under. " +
      "These are the survivors — New York keeps a few of them around to remind everyone " +
      "what red is for.",
    images: [
      { src: "images/luke-07.jpg", alt: "Maroon 1970s Lincoln Continental parked on a wet street outside Sarge's Delicatessen" },
      { src: "images/luke-10.jpg", alt: "Red Porsche 944 parked at night in front of graffiti-covered shutters under the Jodamo sign" },
      { src: "images/picks/lp-0008.jpg", alt: "Red vintage Cadillac convertible rolling up a wide avenue" },
      { src: "images/picks/lp-0071.jpg", alt: "Old red coupe parked at night under storefront light" },
      { src: "images/picks/lp-0082.jpg", alt: "Battered brown sedan with a crumpled trunk waiting at the curb" },
      { src: "images/picks/lp-0100.jpg", alt: "Van painted nose to tail in wildstyle graffiti" },
      { src: "images/picks/lp-0177.jpg", alt: "Black muscle car and a blue Beetle nose to tail on a mural block" },
      { src: "images/picks/lp-0257.jpg", alt: "Red pickup catching sun between Midtown towers" },
      { src: "images/picks/lp-0721.jpg", alt: "Graffiti-bombed van in the snow reading While You Sleep" },
      { src: "images/picks/lp-1462.jpg", alt: "Van buried in graffiti glowing under a streetlamp at night" },
      // origin: dropped 2026-12-01 as 35.jpg (no EXIF)
      { src: "images/picks/drop-35.jpg", origin: "35.jpg", alt: "Brown Arctic Air van with its ladder rack rolling up a fresh-paved avenue" },
      // moved in from Travels / City Lights: all cars live here now
      { src: "images/picks/lp-0007.jpg", alt: "Back of a semi trailer catching gold light on the highway at dusk" },
      { src: "images/picks/lp-0277.jpg", alt: "Yellow cabs idling under sodium light at night" },
      { src: "images/picks/drop-51.jpg", origin: "WhatsApp Image 2026-11-10 at 22.05.03.jpeg", alt: "Kid in a rainbow hat dwarfed by a graffiti-bombed camper van in the rain" },
      { src: "images/picks/drop-52.jpg", origin: "WhatsApp Image 2026-11-10 at 22.04.50.jpeg", alt: "White work van on Eldridge Street editorialized in red spray paint" },
      { src: "images/picks/drop-54.jpg", origin: "WhatsApp Image 2026-11-10 at 22.03.23.jpeg", alt: "Cybertruck tagged in yellow bubble letters outside the projects" },
      // origin: dropped 2026-12-01 as 67-84 (Instagram-size exports)
      { src: "images/archive/sb-0628.jpg", origin: "67.webp", alt: "Blue Cadillac's wire wheel and rain-beaded flank under night light" },
      { src: "images/archive/sb-0034.jpg", origin: "68.png", alt: "Snow-capped Ford Galaxie 500 rusting in a winter yard" },
      { src: "images/archive/sb-0040.jpg", origin: "69.png", alt: "TAURUS badge shining on a rusted-out red tailgate" },
      { src: "images/archive/sb-0115.jpg", origin: "70.png", alt: "Green Fairlane at the 1st Ave Laundry Center mural corner" },
      { src: "images/picks/drop-71.jpg", origin: "71.png", alt: "White van wearing a blue question-mark face on Norfolk Street" },
      { src: "images/archive/sb-0175.jpg", origin: "72.webp (1/3)", alt: "Yellow box truck painted with a giant chicken" },
      { src: "images/archive/sb-0176.jpg", origin: "72.webp (2/3)", alt: "Retired red ambulance parked under the trees" },
      { src: "images/archive/sb-0177.jpg", origin: "72.webp (3/3)", alt: "Mint green Jaguar XJ on a wet cobbled street" },
      { src: "images/archive/sb-0203.jpg", origin: "73.png", alt: "Green Fairlane in profile between a red crosswalk and a red building" },
      { src: "images/archive/sb-0223.jpg", origin: "74.png", alt: "Yodels delivery truck below a sunlit tenement wall" },
      { src: "images/archive/sb-0246.jpg", origin: "75.png", alt: "White camper van loaded to the roof with a ramp at the curb" },
      { src: "images/archive/sb-0242.jpg", origin: "76.png", alt: "Red hightop camper van with cream trim by the ballfield fence" },
      { src: "images/archive/sb-0253.jpg", origin: "77.png", alt: "Red van signed in one silver tag with a porthole window" },
      { src: "images/archive/sb-0263.jpg", origin: "78.png", alt: "Pit bull riding shotgun, leaning out the truck window" },
      { src: "images/archive/sb-0306.jpg", origin: "79.webp (1/3)", alt: "Black Corvair coupe parked by the brownstone stoop" },
      { src: "images/archive/sb-0307.jpg", origin: "79.webp (2/3)", alt: "Teal Toyota van with a roof ladder under scaffolding" },
      { src: "images/archive/sb-0308.jpg", origin: "79.webp (3/3)", alt: "Red Chevy Express against a silver-screened storefront" },
      { src: "images/archive/sb-0330.jpg", origin: "80.png", alt: "Helmeted couple two-up on a vintage motorcycle in traffic" },
      { src: "images/archive/sb-0455.jpg", origin: "81.png", alt: "Road bike leaning by the Bernie-postered food cart" },
      { src: "images/archive/sb-0311.jpg", origin: "82.png", alt: "Blue Econoline van and an old Mercedes paired in a brick courtyard" },
      { src: "images/archive/sb-0095.jpg", origin: "84.png", alt: "Silver Jaguar 420G parked below an ivy-covered wall" },
      { src: "images/picks/drop-133.jpg", origin: "133.jpg", alt: "Two-tone Gyro House van under CVS scaffolding in the rain" },
      { src: "images/picks/mw-03.jpg", origin: "mewe-img-1668723942871.jpg", alt: "Minivan brake lights burning red outside a dead shopping mall" },
    ],
  },
  {
    slug: "city-light",
    title: "CITY LIGHTS",
    intro:
      "Neon, sodium, headlights, dusk. Wet streets, long exposures, a marquee heart in an " +
      "empty theater, the Empire State burning through weather. This is the city after " +
      "the light gets strange — light doing most of the talking.",
    images: [
      { src: "images/luke-04.jpg", alt: "Empty theater bathed in red light with a lit marquee heart hanging in front of velvet curtains" },
      { src: "images/luke-05.jpg", alt: "Empire State Building lit white at dusk between dark silhouetted buildings under heavy clouds" },
      { src: "images/luke-09.jpg", alt: "Red neon Jesus Saves cross glowing against a dark brick building at night" },
      { src: "images/picks/lp-0119.jpg", alt: "Empire State Building disappearing into fog, lit from below" },
      { src: "images/picks/lp-0280.jpg", alt: "Amsterdam Billiards neon burning red on a dark corner" },
      { src: "images/picks/lp-0318.jpg", alt: "Yellow cab streaking past a rainy corner in a long exposure" },
      { src: "images/picks/lp-0321.jpg", alt: "Houston Street corner store glowing orange on a wet night" },
      { src: "images/picks/lp-0325.jpg", alt: "Empty intersection crossed by headlight trails at night" },
      { src: "images/picks/lp-0883.jpg", alt: "Giant McDonald's marquee arches in lightbulbs over Times Square" },
      { src: "images/picks/lp-0886.jpg", alt: "Bus smearing into light across a Times Square corner" },
      { src: "images/picks/lp-0930.jpg", alt: "Park benches shining under lamplight in the rain" },
      { src: "images/picks/lp-1022.jpg", alt: "Storm clouds burning red over an avenue at dusk" },
      { src: "images/picks/lp-1040.jpg", alt: "Orange sunset silhouetting rooftops and taxis on the avenue" },
      { src: "images/picks/lp-1043.jpg", alt: "Sun setting through the steel truss of a bridge" },
      { src: "images/picks/lp-1360.jpg", alt: "Empire State Building's crown lit gold against the night" },
      // origin: dropped 2026-11-30 as 4.jpg, 5.jpg (no EXIF)
      { src: "images/picks/drop-04.jpg", origin: "4.jpg", alt: "Fluted column raking into shadow against deep blue dusk" },
      { src: "images/picks/drop-05.jpg", origin: "5.jpg", alt: "Looking up a lamplit fluted column to the cornice at dusk" },
      // origin: dropped 2026-12-01 as 19-23, 26, 27, 31, 32, 33.jpg (no EXIF)
      { src: "images/picks/drop-19.jpg", origin: "19.jpg", alt: "Haze-gold towers stacked into the light from a high window" },
      { src: "images/picks/drop-20.jpg", origin: "20.jpg", alt: "White deco crown glowing between two dark Midtown slabs" },
      { src: "images/picks/drop-21.jpg", origin: "21.jpg", alt: "Central Park's green seen down a canyon of haze-lit towers" },
      { src: "images/picks/drop-22.jpg", origin: "22.jpg", alt: "The park rolling north under smog light between rooftops" },
      { src: "images/picks/drop-23.jpg", origin: "23.jpg", alt: "Fifth Avenue canyon burning out in morning haze" },
      { src: "images/picks/drop-26.jpg", origin: "26.jpg", alt: "Rooftop clock and a statue hailing the skyline from a roof" },
      { src: "images/picks/drop-27.jpg", origin: "27.jpg", alt: "Empire State and the rooftop clock tower across the rooftops" },
      { src: "images/picks/drop-31.jpg", origin: "31.jpg", alt: "Rooftop statue and clock under the Empire State's spire" },
      { src: "images/picks/drop-32.jpg", origin: "32.jpg", alt: "Checkerboard housing blocks rising over summer trees" },
      { src: "images/picks/drop-33.jpg", origin: "33.jpg", alt: "Red, white and yellow apartment slabs over the treeline" },
      // origin: dropped 2026-12-01 as 40, 45, 47.jpg (no EXIF)
      { src: "images/picks/drop-40.jpg", origin: "40.jpg", alt: "Katz's corner sign under a sky full of distant helicopters" },
      { src: "images/picks/drop-45.jpg", origin: "45.jpg", alt: "Broadway falling into shadow on the way downtown at dusk" },
      { src: "images/picks/drop-47.jpg", origin: "47.jpg", alt: "Low sun pouring gold across an emptied avenue" },
      { src: "images/picks/drop-58.jpg", origin: "WhatsApp Image 2026-11-22 at 22.19.56.jpeg", alt: "Morning sun turning the window blind into a glowing orange Rothko" },
      { src: "images/picks/drop-60.jpg", origin: "PHOTO-2026-11-09-19-44-53 2.jpg", alt: "Sure Thing Chapel neon hearts glowing red over the sidewalk" },
      { src: "images/picks/drop-64.jpg", origin: "PHOTO-2026-10-17-11-00-45.jpg", alt: "The Astor Place cube balanced before Cooper Union in the rain" },
      { src: "images/picks/drop-65.jpg", origin: "PHOTO-2026-10-17-10-50-17.jpg", alt: "Empire State burning white through storm clouds over dark rooftops" },
      { src: "images/picks/drop-66.jpg", origin: "PHOTO-2026-10-17-10-45-57.jpg", alt: "Allen Street intersection shining empty in the rain at night" },
      { src: "images/picks/drop-86.jpg", origin: "PHOTO-2026-09-25-19-18-08.jpg", alt: "Copper glass supertall catching the last light over the Manhattan Bridge" },
      { src: "images/picks/mw-07.jpg", origin: "mewe-img-1668723957240.jpg", alt: "Empire State Building glowing purple into low night fog" },
    ],
  },
  {
    slug: "wild",
    title: "WILD",
    intro:
      "Wheeling, perching, crawling, blooming, showing off. Pigeons running the sky, a " +
      "gecko on the glass, ants on their deadline, a peacock like it invented color. " +
      "Nature keeps a New York office — the wild stuff that lives here too, and the " +
      "water and weather at the edges of the city.",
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
      // origin: dropped 2026-12-01 as 17, 25, 28, 29, 30.jpg (no EXIF)
      { src: "images/picks/drop-17.jpg", origin: "17.jpg", alt: "Backyard sunflowers grown past the roofline, their grower giving two thumbs up" },
      { src: "images/picks/drop-25.jpg", origin: "25.jpg", alt: "Ivy swallowing a courtyard wall above the fire-escape rails" },
      { src: "images/picks/drop-28.jpg", origin: "28.jpg", alt: "Green wall of ivy falling to a hidden brick courtyard" },
      { src: "images/picks/drop-29.jpg", origin: "29.jpg", alt: "Ivy-covered tenement leaning over the courtyard garden below" },
      { src: "images/picks/drop-30.jpg", origin: "30.jpg", alt: "Ivy hanging over a wall like a green curtain under the roofline" },
      // origin: dropped 2026-12-01 as 44.jpg (no EXIF)
      { src: "images/picks/drop-44.jpg", origin: "44.jpg", alt: "Brick path winding through a shaded community garden" },
      // origin: dropped 2026-12-01 as 48.jpg (no EXIF)
      { src: "images/picks/drop-48.jpg", origin: "48.jpg", alt: "Lightning splitting a pink storm sky over the backyard pool" },
      { video: "videos/luke-vid-02.mp4", src: "videos/luke-vid-02.mp4", origin: "VIDEO-2026-10-17-11-06-37.mp4", alt: "Video: gulls milling around the striped parking lot" },
      { src: "images/picks/drop-87.jpg", origin: "PHOTO-2026-09-20-21-06-49.jpg", alt: "Pigeon flock exploding off a wet sidewalk around two walkers" },
      { src: "images/picks/mw-04.jpg", origin: "mewe-img-1668723945856.jpg", alt: "White and pink oleander crowding into a mackerel sky" },
      { src: "images/picks/mw-05.jpg", origin: "mewe-img-1668723948270.jpg", alt: "Nine pigeons silhouetted in a row along a streetlight arm" },
      { src: "images/picks/mw-06.jpg", origin: "mewe-img-1668723951192.jpg", alt: "Cirrus and cumulus tangling in a deep blue sky" },
    ],
  },
];

COLLECTIONS.push({
  slug: "underground",
  title: "UNDERGROUND",
  intro:
    "Waiting, reading, dozing, folded into winter coats, passing through. Wooden benches, " +
    "white tile, fluorescent light, trains going by so fast they turn to weather. Years " +
    "on the Broadway–Lafayette platform — the city's waiting room, photographed like it " +
    "matters, because it does.",
  images: [
    { src: "images/picks/lp-0147.jpg", alt: "Empty subway platform seen across the tracks" },
    { src: "images/picks/lp-0300.jpg", alt: "Broadway-Lafayette platform glowing across the dark tracks" },
    { src: "images/picks/lp-0517.jpg", alt: "Subway tracks converging into the dark under a strip of light" },
    { src: "images/picks/lp-0700.jpg", alt: "Long empty corridor collapsing into one-point perspective" },
    { src: "images/picks/lp-0844.jpg", alt: "Riders in winter plaid on an orange-seated subway car" },
    { src: "images/picks/lp-0984.jpg", alt: "Man waiting far down the platform under fluorescent light" },
    { src: "images/picks/lp-0993.jpg", alt: "Riders on a wooden bench as a train blurs past behind them" },
    { src: "images/picks/lp-1014.jpg", alt: "Sleeper folded over a platform bench beside a waiting train" },
    { src: "images/picks/lp-1264.jpg", alt: "Couple keeping an eye on a sleeper at the end of their bench" },
    { src: "images/picks/lp-1282.jpg", alt: "Warm-lit mezzanine of benches, every rider in their own world" },
    { src: "images/picks/lp-1286.jpg", alt: "Figure sheltered under a blanket beside their bags on the platform" },
    { src: "images/picks/lp-1308.jpg", alt: "Woman reading a red book while the bench beside her sleeps" },
    { src: "images/picks/lp-1323.jpg", alt: "Sleeper on a bench as the express turns to streaks behind him" },
  ],
});

COLLECTIONS.push({
  slug: "walls",
  title: "WALLS",
  intro:
    "Sprayed, pasted, tiled, stenciled, whitewashed over and started again. Mosaic faces, " +
    "spray-paint prophets, a jellyfish on wet asphalt, RAMBO in bubble letters. The city " +
    "repaints itself nightly and signs nobody's name — all of it free, all of it " +
    "temporary, all of it worth stopping for.",
  images: [
    { src: "images/picks/lp-0072.jpg", alt: "Mosaic face set into a red-painted brick wall" },
    { src: "images/picks/lp-0078.jpg", alt: "Ninja turtle mosaic above a doorway awning" },
    { src: "images/picks/lp-0086.jpg", alt: "Giant blue eye mural reading Miss New York" },
    { src: "images/picks/lp-0098.jpg", alt: "Mustached face mural looming over trash bags and a stoop garden" },
    { src: "images/picks/lp-0453.jpg", alt: "Red-washed wall drawing of a grinning face saying ha" },
    { src: "images/picks/lp-0588.jpg", alt: "Little skull and crown drawn in paint pen on a single brick" },
    { src: "images/picks/lp-1464.jpg", alt: "Stenciled portrait eyes staring from the risers of a stairway" },
    { src: "images/picks/lp-1466.jpg", alt: "White jellyfish painted on wet black asphalt" },
    { src: "images/picks/lp-1480.jpg", alt: "Cartoon bird with a blue eye painted on a yellow wall" },
    { src: "images/picks/lp-1483.jpg", alt: "RAMBO in silver bubble letters across a brick wall" },
    // origin: dropped 2026-11-30 as 9.jpg, 10.jpg (no EXIF)
    { src: "images/picks/drop-09.jpg", origin: "9.jpg", alt: "Social Network subway poster with scratched-out eyes and a Moustache tag" },
    { src: "images/picks/drop-10.jpg", origin: "10.jpg", alt: "Nikita poster given a cursive moustache and blacked-out eyes" },
    // origin: dropped 2026-12-01 as 46.jpg (no EXIF)
    { src: "images/picks/drop-46.jpg", origin: "46.jpg", alt: "ROA's giant sleeping rat painted on a stoop wall" },
    { src: "images/picks/drop-53.jpg", origin: "WhatsApp Image 2026-11-10 at 22.03.49.jpeg", alt: "Cellar doors painted as a wedge of cheese with a mouse peeking over" },
    { src: "images/picks/drop-132.jpg", origin: "132.jpg", alt: "DOPE tags rainbow-stacked down a black East Village corner" },
  ],
});

COLLECTIONS.push({
  slug: "five-alarm",
  title: "FIVE ALARM",
  intro:
    "Ladders, hoses, helicopters, half the neighborhood out on the avenue. One East " +
    "Village afternoon when the scaffolded corner caught and the sky went gray — " +
    "watched from the street and from every balcony on the clock-tower block. " +
    "Everyone got out; the cameras stayed up.",
  // origin: dropped 2026-12-01 as 36-39, 41-43.jpg (no EXIF)
  images: [
    { src: "images/picks/drop-36.jpg", origin: "36.jpg", alt: "Tower ladders raised over the burning scaffolded corner as the crowd watches" },
    { src: "images/picks/drop-37.jpg", origin: "37.jpg", alt: "Smoke pouring off the cornice above the fire escapes" },
    { src: "images/picks/drop-38.jpg", origin: "38.jpg", alt: "Fire trucks and ladders filling the avenue below the clock tower" },
    { src: "images/picks/drop-39.jpg", origin: "39.jpg", alt: "Bystanders crossing between the fire trucks under blue sky" },
    { src: "images/picks/drop-41.jpg", origin: "41.jpg", alt: "Police helicopter circling the smoking clock-tower block" },
    { src: "images/picks/drop-42.jpg", origin: "42.jpg", alt: "Ambulances staged down the avenue as a cyclist threads through" },
    { src: "images/picks/drop-43.jpg", origin: "43.jpg", alt: "Crowd in the street watching the smoke roll over the tenements" },
  ],
});

COLLECTIONS.push({
  slug: "travels",
  title: "TRAVELS",
  intro:
    "Coves, motels, boardwalks, barns, deserts. A hoop nailed to weathered wood, a motel " +
    "up to its knees in floodwater, the Steel Pier lit up at night, one figure crossing " +
    "the flats. Sometimes the city lets him leave — proof the eye travels with him.",
  images: [
    { src: "images/picks/lp-0006.jpg", alt: "Basketball hoop nailed to a weathered barn against the treeline" },
    { src: "images/picks/lp-0017.jpg", alt: "Empty bench facing the sea on a coastal road" },
    { src: "images/picks/lp-0019.jpg", alt: "Panorama of a turquoise cove ringed with pines" },
    { src: "images/picks/lp-0033.jpg", alt: "Travel Inn sign over a flooded motel parking lot" },
    { src: "images/picks/lp-0111.jpg", alt: "Lit Hostess outlet store alone in the night" },
    { src: "images/picks/lp-0142.jpg", alt: "Sunset raking across an empty strip-mall parking lot" },
    { src: "images/picks/lp-0202.jpg", alt: "Marina and piers under big clouds in San Francisco" },
    { src: "images/picks/lp-0703.jpg", alt: "Verrazzano bridge fading into fog over gray water" },
    { src: "images/picks/lp-1374.jpg", alt: "Steel Pier ferris wheel lit against the boardwalk night" },
    { src: "images/picks/lp-1389.jpg", alt: "Lone figure walking a cracked desert flat toward the mountains" },
    // origin: dropped 2026-11-30 as 6.jpg, 8.jpg (no EXIF)
    { src: "images/picks/drop-06.jpg", origin: "6.jpg", alt: "Two boys in matching orange plaid shirts posing on a dusty lane" },
    { src: "images/picks/drop-08.jpg", origin: "8.jpg", alt: "Crescent moon over a lamplit backyard fence at dusk" },
    // origin: dropped 2026-12-01 as 15.jpg (no EXIF)
    { src: "images/picks/drop-15.jpg", origin: "15.jpg", alt: "Strip-mall parking lot going blue at dusk under lamp flare" },
    { src: "images/picks/drop-59.jpg", origin: "WhatsApp Image 2026-11-22 at 21.59.49.jpeg", alt: "Maple leaves flooding a backyard around the gray shed" },
    { src: "images/picks/drop-63.jpg", origin: "PHOTO-2026-10-17-12-08-33.jpg", alt: "Red car reflected in the flooded motel lot between blue doors" },
    { video: "videos/luke-vid-01.mp4", src: "videos/luke-vid-01.mp4", origin: "VIDEO-2026-10-17-12-07-06.mp4", alt: "Video: lawn chairs around the covered pool while leaves blow across the patio" },
    { src: "images/picks/drop-88.jpg", origin: "PHOTO-2026-10-12-14-41-34.jpg", alt: "Kentucky bar's broken sign over a graffiti shutter in Barcelona" },
  ],
});

COLLECTIONS.push({
  slug: "shadows",
  title: "IN THE SHADOWS",
  intro:
    "Cast, thrown, stretched, borrowed. Lampposts turned to fishhooks, flags folded " +
    "over the sidewalk, a self-portrait the wind keeps restyling. The city's other " +
    "population — attached at the feet, gone by evening.",
  images: [
    { src: "images/archive/sb-0503.jpg", alt: "Wind-blown shadow self against red brick" },
    { src: "images/archive/sb-0022.jpg", alt: "Head silhouette shadow on a sunlit wall" },
    { src: "images/archive/sb-0101.jpg", alt: "Climbing figure's shadow thrown on a chain-link fence" },
    { src: "images/archive/sb-0127.jpg", alt: "Street pole shadow like a hooked line on concrete" },
    { src: "images/picks/mw-02.jpg", origin: "mewe-img-1668723938753.jpg", alt: "Zigzag railing shadow folded across a peeling two-tone wall" },
    { src: "images/picks/drop-135.jpg", origin: "135.jpg", alt: "Cat silhouette caught in window-gate shadows beside a dimmer switch" },
    { src: "images/picks/drop-140.jpg", origin: "140.webp", alt: "Masked woman in chartreuse pants against a red brick wall cut by shadow" },
    { src: "images/picks/drop-144.jpg", origin: "144.webp", alt: "Chain-link shadows raking across a handball court wall" },
    { src: "images/picks/drop-157.jpg", origin: "157.png", alt: "Woman in yellow pants facing a red brick wall split by a diagonal shadow" },
    { src: "images/archive/sb-0060.jpg", alt: "Looping chair shadow cast across cracked sidewalk slabs" },
    { src: "images/archive/sb-0116.jpg", alt: "Pennant-flag shadows scattered like arrowheads on concrete" },
    { src: "images/archive/sb-0173.jpg", alt: "Man fixing his boot at the curb, watcher shadows in the foreground" },
    { src: "images/archive/sb-0198.jpg", alt: "Hooded figure carrying a coffee tray past an orange wall" },
    { src: "images/archive/sb-0157.jpg", alt: "Traffic light shadow bent across a steel wall" },
    { src: "images/archive/sb-0171.jpg", alt: "Woman on her phone under a looping lamppost shadow" },
    { src: "images/archive/sb-0268.jpg", alt: "Figure shadow cast long on mossy grass" },
    { src: "images/archive/sb-0275.jpg", alt: "Spray shadow figure on an orange wall" },
    { src: "images/archive/sb-0515.jpg", alt: "Flag shadow folded over a sidewalk" },
    { src: "images/archive/sb-0581.jpg", alt: "Row of leaning shadows on asphalt" },
    { src: "images/archive/sb-0641.jpg", alt: "Chimney shadow slanting down a brick face" },
    { src: "images/archive/sb-0644.jpg", alt: "Leaf shadows on an amber wall" },
    { src: "images/picks/drop-55.jpg", origin: "WhatsApp Image 2026-11-22 at 22.04.02 (1).jpeg", alt: "Traffic light, dog and walkers thrown in shadow across a wave mural" },
    { src: "images/picks/drop-62.jpg", origin: "PHOTO-2026-10-17-12-15-40.jpg", alt: "Spiral stairs throwing soft light up a knotty pine wall" },
  ],
});

// Full archive pulled from @sonyblockbuster (private account), newest first.
if (typeof ARCHIVE !== "undefined") {
  COLLECTIONS.push({
  slug: "hidden",
  title: "HIDDEN",
  intro:
    "People the city stops seeing \u2014 asleep under ad copy, folded into blankets, " +
    "faces covered against the cold or the cameras. Still here.",
  images: [
    { src: "images/picks/drop-137.jpg", origin: "137.webp", alt: "Sleeper on the subway floor under a Black Friday ad" },
    { src: "images/picks/drop-138.jpg", origin: "138.webp", alt: "Figure wrapped in a blue blanket on a bench by the Citi Bike rack" },
    { src: "images/picks/drop-139.jpg", origin: "139.webp", alt: "Standing figure draped head-to-toe in a black coat, shopping bags at his feet" },
    { src: "images/picks/drop-141.jpg", origin: "141.webp", alt: "Man asleep in a coin-op massage chair, cap pulled over his eyes" },
    { src: "images/picks/drop-142.jpg", origin: "142.webp", alt: "Hooded figure slumped forward in a wheelchair against a red and grey wall" },
    { src: "images/picks/drop-143.jpg", origin: "143.webp", alt: "Figure folded under a plaid blanket on the Columbus Circle platform bench" },
    { src: "images/picks/drop-145.jpg", origin: "145.webp", alt: "Man asleep on subway steps behind a packed suitcase" },
    { src: "images/picks/drop-146.jpg", origin: "146.webp", alt: "Man stretched out on a park bench, a sheet of paper over his face" },
    { src: "images/picks/drop-147.jpg", origin: "147.webp", alt: "Person in head-to-toe tie-dye behind a mirrored orange visor" },
    { src: "images/picks/drop-148.jpg", origin: "148.webp", alt: "Pink blanket draped over a sleeper on a bench outside Eastanbul" },
    { src: "images/picks/drop-149.jpg", origin: "149.webp", alt: "Figure wrapped in a grey blanket on an office chair beside a LinkNYC kiosk" },
    { src: "images/picks/drop-150.jpg", origin: "150.webp", alt: "Man in a tan hood asleep in a wheelchair, mask hanging from one ear" },
    { src: "images/picks/drop-151.jpg", origin: "151.webp", alt: "Wheelchair sleeper slumped beneath a thank-you-healthcare-workers ad" },
    { src: "images/picks/drop-152.jpg", origin: "152.webp", alt: "Orange-hooded figure seated on an overturned cart at Broadway-Lafayette" },
    { src: "images/picks/drop-153.jpg", origin: "153.webp", alt: "Sleeper under plastic sheeting below a Citibank investing ad" },
    { src: "images/picks/drop-154.jpg", origin: "154.webp", alt: "Yellow-bagged bundle resting under the Citibank window" },
    { src: "images/picks/drop-155.jpg", origin: "155.webp", alt: "Standing figure fully draped in a patterned brown blanket in a doorway" },
    { src: "images/picks/drop-156.jpg", origin: "156.webp", alt: "Sleeper resting on a suitcase beneath a bright graffiti mural" },
    { src: "images/archive/sb-0589.jpg", alt: "Wheelchair drinker silhouette on tiles" },
  ],
});

COLLECTIONS.push({
  slug: "video",
  title: "VIDEO",
  intro:
    "Short takes \u2014 the city moving. Steam finding its way out of the street, " +
    "a laundromat glowing like an aquarium at night, an ice cream truck idling " +
    "under a plume. Fifteen seconds at a time.",
  images: [
    { src: "images/thumbs/vid-02.jpg", video: "videos/vid-02.mp4", alt: "Bubbles N Go laundromat glowing blue on E 2nd St at night" },
    { src: "images/thumbs/vid-09.jpg", video: "videos/vid-09.mp4", alt: "Steam rising through a manhole cover between double yellow lines" },
    { src: "images/thumbs/vid-10.jpg", video: "videos/vid-10.mp4", alt: "City bus pushing through a wall of street steam past RAISE PLOW" },
    { src: "images/thumbs/vid-11.jpg", video: "videos/vid-11.mp4", alt: "Kelsey's Ice Cream truck under a column of steam" },
    { src: "images/thumbs/vid-12.jpg", video: "videos/vid-12.mp4", alt: "Cyclist shadows crossing a sunlit crosswalk" },
    { src: "images/thumbs/vid-03.jpg", video: "videos/vid-03.mp4", alt: "Animatronic mannequin swaying on a shop pedestal" },
    { src: "images/thumbs/vid-06.jpg", video: "videos/vid-06.mp4", alt: "Low sun sparkling across a wave sliding up the sand" },
  ],
});

COLLECTIONS.push({
  slug: "lets-see",
  title: "LET'S SEE",
  intro:
    "The maybes \u2014 clips still auditioning for a spot. Some will move up, " +
    "some will quietly leave.",
  images: [
    { src: "images/thumbs/vid-01.jpg", video: "videos/vid-01.mp4", alt: "Ceiling fan spinning under curved white ceiling coves" },
    { src: "images/thumbs/vid-04.jpg", video: "videos/vid-04.mp4", alt: "Shadow patch drifting over a scruffy summer lawn" },
    { src: "images/thumbs/vid-05.jpg", video: "videos/vid-05.mp4", alt: "Ants working a trail through sand and dry stalks" },
    { src: "images/thumbs/vid-07.jpg", video: "videos/vid-07.mp4", alt: "Beach cove crowd seen from the cliff path above" },
    { src: "images/thumbs/vid-08.jpg", video: "videos/vid-08.mp4", alt: "Pigeons grazing a clover patch below a red-painted wall" },
  ],
});

COLLECTIONS.push({
  slug: "unfiled",
  title: "UNFILED",
  intro:
    "The in-box \u2014 photographs that haven\u2019t found their category yet.",
  images: [
  ],
});

COLLECTIONS.push({
    slug: "archive",
    title: "ARCHIVE",
    intro:
      "Shot, kept, posted, pulled, every one of them. Six hundred and eighty-six " +
      "photographs from @sonyblockbuster, newest first — the whole roll, uncurated. " +
      "Start walking.",
    images: ARCHIVE.map((a) => ({ src: a.src, alt: a.alt || "Photograph by Luke Mathews" })),
  });
}
