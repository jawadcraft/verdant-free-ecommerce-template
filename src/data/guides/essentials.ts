import type { PlantCareGuide } from '../../types';

export const essentialGuides: PlantCareGuide[] = [
  {
    id: 'g-01',
    slug: 'beginner-indoor-plants',
    title: "A Complete Beginner's Guide to Indoor Plants",
    excerpt: 'Choose a first plant, read its light, and build a routine that survives a busy week.',
    topic: 'Beginner',
    readMinutes: 8,
    image: '/images/guides/beginner.webp',
    intro:
      'Indoor gardening is less about having a green thumb and more about paying attention to three things: light, water and the plant in front of you. This guide sets up a simple, honest approach that works for most homes.',
    sections: [
      {
        heading: 'Start with the light you actually have',
        body: [
          'Before buying anything, watch your room for a day. Note where sunlight lands and for how long. A window that receives a few hours of gentle morning sun is very different from a shaded hallway.',
          'Most houseplants sold as “easy” want bright, indirect light. If your space is dim, choose a low-light tolerant plant rather than expecting a sun-lover to adapt.',
        ],
      },
      {
        heading: 'Choose one plant, not five',
        body: [
          'Pick a single resilient plant: golden pothos, snake plant, ZZ plant or a peace lily. Learn how it responds to your room for a month before expanding.',
          'Buy the healthiest plant you can: firm leaves, no mushy stems, no visible pests along the leaf undersides.',
        ],
      },
      {
        heading: 'Water by feel, not by calendar',
        body: [
          'Push a finger into the soil, or use a moisture meter. Water when the soil is dry to the plant’s preferred depth, then water thoroughly until it drains.',
          'Never let a pot stand in its saucer of runoff. Empty the saucer ten minutes after watering.',
        ],
      },
      {
        heading: 'A first-month routine',
        body: ['Keep it simple and repeatable.'],
        steps: [
          'Week 1: place the plant, resist watering, observe leaf colour.',
          'Week 2: check soil at 3 cm depth; water only if dry.',
          'Week 3: rotate the pot a quarter turn for even growth.',
          'Week 4: inspect leaf undersides for pests; wipe dust from leaves.',
        ],
        tip: 'A plant that loses one or two older leaves after moving is usually adjusting, not dying. Give it two weeks of stability before changing anything.',
      },
    ],
    relatedSpecies: ['Monstera deliciosa', 'Epipremnum aureum', 'Dracaena trifasciata'],
    relatedProductSlugs: ['golden-pothos', 'snake-plant', 'zz-plant', 'moisture-meter'],
    seoTitle: "Beginner's Guide to Indoor Plants | VERDANT",
    seoDescription:
      'A practical beginner guide to houseplants: choosing your first plant, reading light, watering by feel and a simple first-month routine.',
    status: 'published',
  },
  {
    id: 'g-02',
    slug: 'how-to-water-indoor-plants',
    title: 'How to Water Indoor Plants Correctly',
    excerpt: 'Depth, drainage, and the signs of too much versus too little.',
    topic: 'Watering',
    readMinutes: 7,
    image: '/images/guides/watering.webp',
    intro:
      'Overwatering is the most common way indoor plants die, usually slowly, beneath the soil where you cannot see it. The goal is not a schedule; it is a wet-to-dry cycle that lets roots breathe.',
    sections: [
      {
        heading: 'Water deeply, then wait',
        body: [
          'A small daily sip keeps the top of the soil wet and the roots shallow. Instead, water thoroughly until it runs from the drainage hole, then wait for the soil to dry to the depth that plant prefers.',
          'Most foliage plants want the top 3–5 cm dry. Succulents and cacti want the entire pot dry. Ferns and calatheas prefer the surface just barely dry.',
        ],
      },
      {
        heading: 'Read the pot, not only the plant',
        body: [
          'A small pot dries faster than a large one. Terracotta dries faster than glazed ceramic. Airy soil dries faster than dense mix. Check with your finger or a meter before you water.',
          'A pot with no drainage is a cachepot. Keep the plant in a nursery pot inside it, and never pour water directly into the outer container.',
        ],
      },
      {
        heading: 'Signs to compare',
        body: ['Symptoms can overlap, so check the soil as well as the leaves.'],
        steps: [
          'Too much water: yellowing lower leaves, soft stems, soggy soil, fungus gnats.',
          'Too little water: crisp brown edges, curling leaves, a light pot that sounds hollow.',
          'Just right: firm stems, growing tips, soil that dries between waterings.',
        ],
        tip: 'When in doubt, wait. Most plants recover from a missed watering far more easily than from a flooded pot.',
      },
    ],
    relatedSpecies: ['Spathiphyllum wallisii', 'Zamioculcas zamiifolia', 'Nephrolepis exaltata'],
    relatedProductSlugs: ['moisture-meter', 'brass-watering-can', 'clay-pebble-tray'],
    seoTitle: 'How to Water Indoor Plants Correctly | VERDANT',
    seoDescription:
      'Learn how to water houseplants by soil depth and drainage, and tell overwatering from underwatering.',
    status: 'published',
  },
  {
    id: 'g-03',
    slug: 'direct-vs-indirect-sunlight',
    title: 'Understanding Direct and Indirect Sunlight',
    excerpt: 'What plant labels mean, and how to read the light in your own room.',
    topic: 'Light',
    readMinutes: 6,
    image: '/images/guides/light.webp',
    intro:
      'Light is the one condition you cannot fix by trying harder. Understanding the difference between direct sun, bright indirect light and shade is the foundation of keeping a plant alive in the right place.',
    sections: [
      {
        heading: 'The three practical levels',
        body: [
          'Direct sun means the sun’s rays fall on the plant without obstruction. Bright indirect light means a well-lit space near a window but without the sun hitting the leaves. Low light means some distance from a window, or a shaded room.',
          'A south or west window usually gives strong light; east gives gentler morning sun; north is often the lowest. Curtains, balconies and neighbouring buildings all change this.',
        ],
      },
      {
        heading: 'Match the plant to the window',
        body: [
          'Succulents, flowering plants and many trees want direct sun or the brightest spot available. Ferns, calatheas and peace lilies prefer gentler light. Snake plants and ZZ plants tolerate low light, though they grow slowly.',
          'If a plant stretches toward the window with long gaps between leaves, it is asking for more light. If leaves bleach or develop crisp brown patches, it may be getting too much direct sun.',
        ],
      },
      {
        heading: 'A cheap test',
        body: [
          'Hold your hand about 30 cm above a surface near the window at midday. A sharp dark shadow suggests strong light; a soft shadow, medium; almost no shadow, low light.',
        ],
        tip: 'Rotate pots a quarter turn weekly so all sides of the plant receive light.',
      },
    ],
    relatedSpecies: ['Ficus lyrata', 'Sansevieria trifasciata', 'Echeveria elegans'],
    relatedProductSlugs: ['ficus-lyrata', 'snake-plant', 'echeveria'],
    seoTitle: 'Direct vs Indirect Sunlight for Plants | VERDANT',
    seoDescription:
      'Understand direct sun, bright indirect light and low light, and how to match houseplants to your windows.',
    status: 'published',
  },
  {
    id: 'g-04',
    slug: 'choosing-right-soil',
    title: 'Choosing the Right Soil for Your Plants',
    excerpt: 'Aroids, succulents, ferns and flowering plants do not want the same mix.',
    topic: 'Soil',
    readMinutes: 6,
    image: '/images/guides/soil.webp',
    intro:
      'Soil is not dirt. For a potted plant it is a structure that must hold moisture, admit air, and support roots for years. The right mix depends on where the plant evolved.',
    sections: [
      {
        heading: 'What a good mix does',
        body: [
          'A good potting mix holds water without becoming a swamp, drains freely, and stays airy enough for roots to breathe. Perlite, bark, pumice, coir and compost adjust those properties.',
          'Garden soil is usually too dense for pots. Use a potting mix made for containers.',
        ],
      },
      {
        heading: 'Simple starting recipes',
        body: ['Think in parts by volume.'],
        steps: [
          'Aroids (monstera, philodendron): 3 parts potting mix, 2 parts bark, 1 part perlite.',
          'Succulents and cacti: 2 parts gritty cactus mix, 1 part pumice or coarse sand.',
          'Ferns and calatheas: 3 parts potting mix, 1 part coco coir, 1 part perlite.',
          'Flowering shrubs in the garden: improve native soil with compost rather than replacing it entirely.',
        ],
        tip: 'If a pot dries fast and the plant still looks thirsty, increase the moisture-retaining component. If the soil stays wet for weeks, add more perlite and bark.',
      },
    ],
    relatedSpecies: ['Monstera deliciosa', 'Echeveria elegans', 'Calathea orbifolia'],
    relatedProductSlugs: ['potting-mix', 'terracotta-drainage-pot', 'clay-pebble-tray'],
    seoTitle: 'Choosing the Right Soil for Plants | VERDANT',
    seoDescription:
      'Compare potting mixes for aroids, succulents, ferns and flowering plants, with simple recipes.',
    status: 'published',
  },
  {
    id: 'g-05',
    slug: 'how-to-repot-houseplant',
    title: 'How to Repot a Houseplant',
    excerpt: 'When to size up, how to loosen roots, and what to do after.',
    topic: 'Soil',
    readMinutes: 7,
    image: '/images/guides/repotting.webp',
    intro:
      'Repotting is part maintenance, part reset. Done at the right time, it gives roots room and refreshes exhausted soil. Done too often or in the wrong season, it can set a plant back.',
    sections: [
      {
        heading: 'When it is actually needed',
        body: [
          'Roots circling the surface, water running straight through, or a plant that dries out within a day are signals that the pot is outgrown. Many plants are happy for two to three years in one pot.',
          'Late spring and early summer are the safest times, when growth is active.',
        ],
      },
      {
        heading: 'The process',
        body: ['Work on a tray or newspaper, and pre-moisten the new mix.'],
        steps: [
          'Water lightly a day before so the root ball holds together.',
          'Choose a pot 2–4 cm wider, with drainage.',
          'Turn the pot and gently pull the plant free; loosen the outer roots.',
          'Trim dead or circling roots with clean pruners.',
          'Set the plant so the crown sits at the same height, fill around it, and firm the mix.',
          'Water thoroughly and keep it out of direct sun for a week.',
        ],
        tip: 'Do not fertilise newly repotted plants for four to six weeks; fresh mix and stressed roots do not need it.',
      },
    ],
    relatedSpecies: ['Ficus lyrata', 'Philodendron ’Birkin’', 'Zamioculcas zamiifolia'],
    relatedProductSlugs: ['potting-mix', 'trowel-scoop-set', 'terracotta-drainage-pot', 'bypass-pruner'],
    seoTitle: 'How to Repot a Houseplant | VERDANT',
    seoDescription:
      'A step-by-step guide to repotting houseplants: timing, pot sizing, root handling and aftercare.',
    status: 'published',
  },
  {
    id: 'g-06',
    slug: 'drainage-and-root-health',
    title: 'Understanding Drainage and Root Health',
    excerpt: 'Why a drainage hole matters more than anything decorative.',
    topic: 'Soil',
    readMinutes: 6,
    image: '/images/guides/repotting.webp',
    intro:
      'Roots need water and also air. A pot that cannot drain removes the air, and root rot follows quietly. Good drainage is the least glamorous and most important part of keeping a plant alive.',
    sections: [
      {
        heading: 'What root rot looks like',
        body: [
          'Healthy roots are pale, firm and spread through the soil. Rotten roots are brown, soft and smell sour. Above the soil, the signs are yellowing leaves, mushy stems and soil that never dries.',
          'If you suspect rot, unpot the plant, rinse the roots, trim the mushy parts with sterilised scissors, and repot into fresh, airy mix with a drainage hole.',
        ],
      },
      {
        heading: 'Practical drainage habits',
        body: ['These small habits prevent most problems.'],
        steps: [
          'Always use a pot with a hole, or a cachepot with a nursery pot inside.',
          'Empty the saucer after watering.',
          'Add perlite or bark to dense mixes.',
          'Raise the pot on pebbles or a stand if water pools underneath.',
          'Match pot size to root size; oversized pots hold too much wet soil.',
        ],
        tip: 'A layer of pebbles in the bottom of a sealed pot does not create drainage; it just raises the water table. Use a draining pot instead.',
      },
    ],
    relatedSpecies: ['Monstera deliciosa', 'Aloe barbadensis miller'],
    relatedProductSlugs: ['terracotta-drainage-pot', 'clay-pebble-tray', 'potting-mix'],
    seoTitle: 'Drainage and Root Health for Potted Plants | VERDANT',
    seoDescription:
      'Learn to spot root rot and build simple drainage habits that keep houseplant roots healthy.',
    status: 'published',
  },
  {
    id: 'g-07',
    slug: 'caring-for-monstera',
    title: 'Caring for Monstera Plants',
    excerpt: 'Light for splits, support for size, and when the leaves tell you something.',
    topic: 'Species',
    readMinutes: 6,
    image: '/images/guides/species.webp',
    intro:
      'Monstera deliciosa is generous but opinionated about light. With the right conditions it grows quickly into a large, dramatic plant; without them it survives with fewer splits and smaller leaves.',
    sections: [
      {
        heading: 'Light and position',
        body: [
          'Give it bright, indirect light. In lower light, new leaves appear small and solid; in strong filtered light they fenestrate. Avoid scorching midday sun.',
          'It is a climber by nature. A moss pole or trellis encourages larger leaves and a tidier shape.',
        ],
      },
      {
        heading: 'Water and feed',
        body: [
          'Water when the top 3–4 cm of soil is dry, and let it drain fully. Reduce watering in winter. Feed with a mild balanced liquid food every four weeks through spring and summer.',
          'Wipe the leaves with a damp cloth occasionally; broad leaves collect dust.',
        ],
      },
      {
        heading: 'What the leaves say',
        body: ['Monstera is fairly communicative.'],
        steps: [
          'Yellow lower leaves: often overwatering; check the soil first.',
          'Crisp brown edges: dry air or underwatering.',
          'No splits on mature leaves: likely insufficient light.',
          'Drooping whole plant: thirsty, or roots are struggling.',
        ],
        tip: 'Aerial roots can be guided into the soil or left to cling to support; both are fine.',
      },
    ],
    relatedSpecies: ['Monstera deliciosa'],
    relatedProductSlugs: ['monstera-deliciosa', 'liquid-plant-food', 'ribbed-stoneware-planter'],
    seoTitle: 'Caring for Monstera Plants | VERDANT',
    seoDescription:
      'Monstera care: light for fenestration, climbing support, watering rhythm, feeding and leaf troubleshooting.',
    status: 'published',
  },
  {
    id: 'g-08',
    slug: 'caring-for-snake-plants',
    title: 'Caring for Snake Plants',
    excerpt: 'The rare plant that prefers being left alone.',
    topic: 'Species',
    readMinutes: 5,
    image: '/images/guides/species.webp',
    intro:
      'Snake plants (Dracaena trifasciata) are forgiving, but "hard to kill" is not the same as "no care". They still rot in wet soil and still need some light to grow.',
    sections: [
      {
        heading: 'Water is the whole story',
        body: [
          'Let the soil dry completely, then water deeply. In summer this may be every three weeks; in winter it might be six or more. When in doubt, wait.',
          'The most common mistake is watering on a schedule. Check the soil every time.',
        ],
      },
      {
        heading: 'Light, soil and size',
        body: [
          'They tolerate low light but grow best in bright, indirect light. A gritty, fast-draining mix and a pot with drainage matter more than any other detail.',
          'Divide crowded clumps in spring if the plant fills its pot completely.',
        ],
        tip: 'Wipe leaves with a damp cloth; the plant’s matte finish is natural, not dust. Do not use leaf shine.',
      },
    ],
    relatedSpecies: ['Dracaena trifasciata'],
    relatedProductSlugs: ['snake-plant', 'terracotta-drainage-pot', 'moisture-meter'],
    seoTitle: 'Caring for Snake Plants | VERDANT',
    seoDescription:
      'Snake plant care made simple: complete soil drying, gritty mix, light tolerance and division.',
    status: 'published',
  },
  {
    id: 'g-09',
    slug: 'caring-for-pothos',
    title: 'Caring for Pothos',
    excerpt: 'Trailing, rooting, pruning: the easiest plant to keep growing.',
    topic: 'Species',
    readMinutes: 5,
    image: '/images/guides/species.webp',
    intro:
      'Pothos (Epipremnum aureum) grows in almost any room and roots from almost any cutting. It is the plant to learn on, and it remains rewarding once you know more.',
    sections: [
      {
        heading: 'Light and water',
        body: [
          'Medium to bright indirect light keeps the variegation strong. It survives low light but grows more slowly and leggy.',
          'Let the top half of the soil dry between waterings. Yellow leaves usually mean too much water, not too little.',
        ],
      },
      {
        heading: 'Keep it full',
        body: [
          'Trailing stems can become bare near the pot over time. Trim long vines just above a node and root the cuttings in water; replant them into the pot to make it fuller.',
        ],
        steps: [
          'Cut a stem with at least two nodes.',
          'Place it in water, changing it weekly.',
          'Plant out when roots are 5 cm long.',
        ],
        tip: 'Pothos is toxic to pets if chewed; keep it out of reach in pet households.',
      },
    ],
    relatedSpecies: ['Epipremnum aureum'],
    relatedProductSlugs: ['golden-pothos', 'seagrass-basket-planter', 'ceramic-cylinder-planter'],
    seoTitle: 'Caring for Pothos Plants | VERDANT',
    seoDescription:
      'Pothos care: light, watering, pruning and rooting cuttings to keep a trailing plant full.',
    status: 'published',
  },
  {
    id: 'g-10',
    slug: 'caring-for-peace-lilies',
    title: 'Caring for Peace Lilies',
    excerpt: 'Reading the droop, encouraging blooms, and keeping leaves glossy.',
    topic: 'Species',
    readMinutes: 5,
    image: '/images/guides/species.webp',
    intro:
      'Peace lilies (Spathiphyllum) tell you what they need: leaves droop when thirsty and lift after watering. They flower indoors with enough light, and they handle moderate shade better than most flowering plants.',
    sections: [
      {
        heading: 'Water and light',
        body: [
          'Keep the soil evenly moist, not saturated. Medium indirect light encourages white spathes; deep shade keeps leaves alive but stops flowering.',
          'They are dramatic drinkers. A plant that looks collapsed at noon can stand upright by evening after watering.',
        ],
      },
      {
        heading: 'Leaves and flowers',
        body: [
          'Brown tips often mean dry air or inconsistent watering. Trim them with sharp scissors following the leaf shape.',
          'Remove faded flowers at the base to redirect energy. Feed mildly in spring.',
        ],
        tip: 'Peace lilies are toxic to pets and people if chewed; place them thoughtfully.',
      },
    ],
    relatedSpecies: ['Spathiphyllum wallisii'],
    relatedProductSlugs: ['peace-lily', 'liquid-plant-food', 'moisture-meter'],
    seoTitle: 'Caring for Peace Lilies | VERDANT',
    seoDescription:
      'Peace lily care: watering signals, light for flowering, trimming brown tips and pet-safety notes.',
    status: 'published',
  },
];
