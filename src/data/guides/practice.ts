import type { PlantCareGuide } from '../../types';

export const practiceGuides: PlantCareGuide[] = [
  {
    id: 'g-11',
    slug: 'caring-for-succulents',
    title: 'Caring for Succulents',
    excerpt: 'Sun, grit and restraint: the three things that keep succulents compact.',
    topic: 'Species',
    readMinutes: 6,
    image: '/images/guides/species.webp',
    intro:
      'Succulents store water in their leaves and stems, which makes them drought-tolerant but vulnerable to kindness. Most failures come from too much water and too little light, not neglect.',
    sections: [
      {
        heading: 'Light first',
        body: [
          'Most succulents want several hours of direct sun or the brightest indirect light available. Without it, rosettes stretch, colour fades and stems become weak.',
          'Haworthias and some aloes tolerate gentler light; echeverias and cacti generally want more.',
        ],
      },
      {
        heading: 'Water like a desert',
        body: [
          'Soak the pot, then let it dry completely before watering again. In winter, most succulents need very little water. Always use a gritty mix and a pot with drainage.',
          'Soft, translucent leaves usually mean rot; wrinkled, dull leaves usually mean thirst.',
        ],
      },
      {
        heading: 'Keeping shape',
        body: ['Small habits keep them looking their best.'],
        steps: [
          'Turn pots regularly for even light.',
          'Remove dried lower leaves to avoid pests.',
          'Propagate fallen leaves on dry soil.',
          'Do not water the rosette centre; water the soil.',
        ],
        tip: 'Cactus spines and glochids can injure pets and people. Handle with gloves or folded cloth.',
      },
    ],
    relatedSpecies: ['Echeveria elegans', 'Haworthiopsis fasciata', 'Crassula ovata'],
    relatedProductSlugs: ['echeveria', 'zebra-haworthia', 'jade-plant', 'golden-barrel-cactus'],
    seoTitle: 'Caring for Succulents | VERDANT',
    seoDescription:
      'Succulent care: light requirements, soak-and-dry watering, gritty soil and propagation.',
    status: 'published',
  },
  {
    id: 'g-12',
    slug: 'seasonal-plant-care-pakistan',
    title: 'Seasonal Plant Care in Pakistan',
    excerpt: 'A practical year through summer heat, monsoon humidity and winter chill.',
    topic: 'Seasonal',
    readMinutes: 8,
    image: '/images/guides/seasonal.webp',
    intro:
      'Pakistan’s climate varies enormously between cities and seasons, so treat this as a framework rather than a fixed calendar. The principle is the same everywhere: let the weather tell you when to change water, light and placement.',
    sections: [
      {
        heading: 'Summer: heat and harsh sun',
        body: [
          'Move tender indoor plants away from west-facing glass in the afternoon. Water more often but still check the soil first; heat dries pots fast, especially terracotta.',
          'Outdoor pots may need daily water in extreme heat. Mulch the surface to slow evaporation.',
        ],
      },
      {
        heading: 'Monsoon: humidity and rot',
        body: [
          'Humidity rises and soil dries slowly. Water less, ensure drainage, and watch for fungal spots on leaves. Improve airflow rather than adding more water.',
          'Outdoor plants should not sit in waterlogged saucers or beds.',
        ],
      },
      {
        heading: 'Winter: slow growth',
        body: [
          'Most plants grow less. Reduce watering and stop fertilising. Protect tropical plants from cold glass and draughts; some will need a brighter, warmer spot.',
          'In heated rooms, humidity drops. Group plants together or use a pebble tray, and check for spider mites.',
        ],
        tip: 'Use a moisture meter in every season. The calendar lies more often than the soil does.',
      },
    ],
    relatedSpecies: ['Ficus elastica', 'Bougainvillea glabra', 'Nephrolepis exaltata'],
    relatedProductSlugs: ['moisture-meter', 'clay-pebble-tray', 'terracotta-drainage-pot'],
    seoTitle: 'Seasonal Plant Care in Pakistan | VERDANT',
    seoDescription:
      'Seasonal houseplant care in Pakistan: summer heat, monsoon humidity and winter light, with practical adjustments.',
    status: 'published',
  },
  {
    id: 'g-13',
    slug: 'creating-a-balcony-garden',
    title: 'Creating a Balcony Garden',
    excerpt: 'Assess sun, wind and weight before filling a small outdoor space.',
    topic: 'Space',
    readMinutes: 7,
    image: '/images/guides/space.webp',
    intro:
      'A balcony is a miniature climate: hotter, windier and brighter than the room behind it. Plan for those conditions and you can grow far more than you expect in a few square metres.',
    sections: [
      {
        heading: 'Survey the space',
        body: [
          'Note how many hours of direct sun reach the floor, where wind hits hardest, and whether there is a water source nearby. Weight matters: wet pots are heavy, so keep the largest containers near structural edges.',
          'Measure the railing height and the walkway width. Leave room to water comfortably.',
        ],
      },
      {
        heading: 'Choose layers',
        body: ['A good balcony uses all three levels.'],
        steps: [
          'Floor: large pots with trees, bamboo or flowering shrubs.',
          'Railing: hanging baskets and trailing succulents.',
          'Wall: a trellis for bougainvillea or jasmine.',
          'Table: herbs, succulents and a watering can.',
        ],
      },
      {
        heading: 'Keep it alive',
        body: [
          'Group plants by water need. Use trays to catch runoff. In hot months, water early morning; in humid months, water less and check drainage.',
        ],
        tip: 'Before drilling or hanging anything heavy, check what the railing is made of and what your building permits.',
      },
    ],
    relatedSpecies: ['Bougainvillea glabra', 'Lavandula angustifolia', 'Petunia × hybrida'],
    relatedProductSlugs: ['bougainvillea', 'lavender', 'petunia', 'seagrass-basket-planter'],
    seoTitle: 'Creating a Balcony Garden | VERDANT',
    seoDescription:
      'Plan a balcony garden in Pakistan: assess sun and wind, layer plants by height, and keep containers alive.',
    status: 'published',
  },
  {
    id: 'g-14',
    slug: 'plants-for-small-apartments',
    title: 'Choosing Plants for Small Apartments',
    excerpt: 'Compact growers, vertical space, and plants that tolerate imperfect light.',
    topic: 'Space',
    readMinutes: 6,
    image: '/images/guides/space.webp',
    intro:
      'Small spaces reward plants with compact habits and forgiving needs. The goal is not a jungle; it is a few healthy plants that fit the life you actually have.',
    sections: [
      {
        heading: 'Think in vertical layers',
        body: [
          'A shelf, a hanging pot and one floor plant can make a room feel lush without using three corners. Trailing plants soften high shelves; upright plants anchor low ones.',
          'Choose slower-growing species: ZZ plants, snake plants, haworthias, compact philodendrons.',
        ],
      },
      {
        heading: 'Respect the light',
        body: [
          'In a rented flat you may not control the windows. Choose plants for the light you have rather than moving furniture around a plant that will not cope.',
          'A small LED grow light on a timer is a practical option for a dark desk or interior bathroom.',
        ],
      },
      {
        heading: 'A short list',
        body: ['Reliable compact candidates.'],
        steps: [
          'Desk: haworthia, pothos, philodendron birkin.',
          'Shelf: succulents, peperomia, trailing sedum.',
          'Floor: snake plant, ZZ plant, dwarf umbrella.',
          'Hanging: burro’s tail, Boston fern in a bathroom.',
        ],
        tip: 'Fewer, healthier plants look better in a small room than a crowded collection of struggling ones.',
      },
    ],
    relatedSpecies: ['Zamioculcas zamiifolia', 'Haworthiopsis fasciata', 'Philodendron ’Birkin’'],
    relatedProductSlugs: ['zz-plant', 'zebra-haworthia', 'philodendron-birkin', 'burros-tail'],
    seoTitle: 'Plants for Small Apartments | VERDANT',
    seoDescription:
      'Choose compact, low-light-tolerant plants for small apartments using vertical space sensibly.',
    status: 'published',
  },
  {
    id: 'g-15',
    slug: 'understanding-humidity',
    title: 'Understanding Plant Humidity Requirements',
    excerpt: 'What humidity does, which plants care, and which home remedies are worth it.',
    topic: 'Watering',
    readMinutes: 6,
    image: '/images/guides/watering.webp',
    intro:
      'Humidity is the amount of water vapour in the air. Plants from humid climates lose water quickly in dry indoor air, especially in winter or air-conditioned rooms. Not every plant cares equally.',
    sections: [
      {
        heading: 'Which plants notice',
        body: [
          'Ferns, calatheas, alocasias, anthuriums and monsteras come from humid understories and show crisp edges or curled leaves in dry air. Succulents, snake plants and olives are comfortable in ordinary dry rooms.',
          'The signs are general: brown tips, papery edges, new leaves that fail to unfurl. Check watering and light before blaming humidity alone.',
        ],
      },
      {
        heading: 'Practical options',
        body: ['From simplest to most effective.'],
        steps: [
          'Group plants together to create a slightly moister microclimate.',
          'Use a pebble tray with water below the pot base.',
          'Move humidity-lovers to a bright bathroom.',
          'Run a humidifier in the room, especially in winter.',
          'Avoid misting as a primary solution; it wets the leaves briefly and can encourage spots.',
        ],
        tip: 'Good airflow matters as much as humidity. Wet leaves plus still air invites fungal problems.',
      },
    ],
    relatedSpecies: ['Calathea orbifolia', 'Nephrolepis exaltata', 'Alocasia × amazonica'],
    relatedProductSlugs: ['clay-pebble-tray', 'calathea-orbifolia', 'boston-fern', 'brass-watering-can'],
    seoTitle: 'Understanding Plant Humidity | VERDANT',
    seoDescription:
      'Learn which houseplants care about humidity, how to recognise dry air, and which remedies actually help.',
    status: 'published',
  },
  {
    id: 'g-16',
    slug: 'identifying-common-pests',
    title: 'How to Identify Common Plant Pests',
    excerpt: 'Fungus gnats, spider mites, mealybugs, aphids and scale, with gentle first steps.',
    topic: 'Pests',
    readMinutes: 7,
    image: '/images/guides/pests.webp',
    intro:
      'Most indoor pests are small, slow and treatable when caught early. Inspect leaf undersides and new growth weekly. This guide is for identification and routine hygiene, not for diagnosing a severe infestation; when in doubt, isolate the plant and seek expert advice.',
    sections: [
      {
        heading: 'The common five',
        body: [
          'Fungus gnats: small black flies around damp soil. Often a sign of overwatering.',
          'Spider mites: fine webbing, pale stippling on leaves, worst in dry warmth.',
          'Mealybugs: white cottony clumps at leaf joints.',
          'Aphids: clusters of small green or black insects on new growth.',
          'Scale: brown or white bumps fixed to stems and leaves.',
        ],
      },
      {
        heading: 'First response',
        body: ['Act gently before reaching for anything strong.'],
        steps: [
          'Isolate the plant from the others.',
          'Wipe or rinse visible insects off with a damp cloth or shower.',
          'Remove badly affected leaves with clean pruners.',
          'Improve airflow and correct watering.',
          'If needed, follow the label of a horticultural product; patch test first.',
        ],
        tip: 'Recheck every week for a month. Many pests return from eggs after the first clean-up.',
      },
    ],
    relatedSpecies: ['Ficus benjamina', 'Rosa damascena', 'Calathea orbifolia'],
    relatedProductSlugs: ['neem-leaf-spray', 'bypass-pruner', 'moisture-meter'],
    seoTitle: 'Identifying Common Houseplant Pests | VERDANT',
    seoDescription:
      'Identify fungus gnats, spider mites, mealybugs, aphids and scale, with safe first steps and prevention.',
    status: 'published',
  },
  {
    id: 'g-17',
    slug: 'basic-pruning',
    title: 'Basic Pruning Techniques',
    excerpt: 'Clean cuts, the right node, and when to leave a plant alone.',
    topic: 'Beginner',
    readMinutes: 6,
    image: '/images/guides/pruning.webp',
    intro:
      'Pruning shapes plants, removes dead growth and encourages branching. For most houseplants it is a small, occasional task, not a seasonal overhaul. The main requirement is a sharp, clean tool.',
    sections: [
      {
        heading: 'What to cut',
        body: [
          'Remove dead, yellowing or diseased leaves first. Then trim leggy stems back to a node, the small bump where a new leaf or root can emerge. Cut just above the node at a slight angle.',
          'For flowering shrubs, prune after flowering or in late winter depending on species. If unsure, remove only dead material.',
        ],
      },
      {
        heading: 'Method',
        body: ['A repeatable routine.'],
        steps: [
          'Clean the blade with alcohol before starting.',
          'Make one confident cut rather than several ragged ones.',
          'Remove no more than a third of the plant at once.',
          'Fertilise lightly after active regrowth begins.',
          'Keep cuttings that have nodes: they can root in water.',
        ],
        tip: 'Do not prune a plant that is already stressed by pests, drought or a recent move. Fix the cause first.',
      },
    ],
    relatedSpecies: ['Ficus lyrata', 'Pothos', 'Hibiscus rosa-sinensis'],
    relatedProductSlugs: ['bypass-pruner', 'hand-fork'],
    seoTitle: 'Basic Pruning Techniques | VERDANT',
    seoDescription:
      'Learn basic plant pruning: when to cut, where the node sits, tool hygiene and how much to remove.',
    status: 'published',
  },
  {
    id: 'g-18',
    slug: 'choosing-right-pot',
    title: 'Choosing the Right Plant Pot',
    excerpt: 'Size, drainage, material and the saucer question.',
    topic: 'Soil',
    readMinutes: 6,
    image: '/images/guides/repotting.webp',
    intro:
      'A pot is a plant’s root environment, not just a decorative choice. The right size and material make watering easier; the wrong one makes it harder no matter how careful you are.',
    sections: [
      {
        heading: 'Size and drainage',
        body: [
          'Choose a pot 2–4 cm wider than the root ball. An oversized pot holds excess wet soil and invites rot. Always prefer drainage holes, or keep the plant in a nursery pot inside a decorative cachepot.',
          'If you love a sealed planter, use it as a cover and remove the inner pot for watering.',
        ],
      },
      {
        heading: 'Material matters',
        body: [
          'Terracotta is porous and dries faster: good for succulents and plants prone to wet roots. Glazed ceramic holds moisture longer. Woven baskets need a waterproof lining. Wood and metal vary; check for rust-resistant finishes.',
        ],
        steps: [
          'Terracotta: high drainage, heavier, ages beautifully.',
          'Glazed stoneware: moderate drainage, slower drying.',
          'Basket: cachepot only; light and warm.',
          'Self-watering: convenient but easy to overfill; use carefully.',
        ],
        tip: 'A pot with a proper saucer protects furniture. Empty the saucer after watering.',
      },
    ],
    relatedSpecies: ['Crassula ovata', 'Monstera deliciosa', 'Spathiphyllum wallisii'],
    relatedProductSlugs: ['terracotta-drainage-pot', 'ceramic-cylinder-planter', 'seagrass-basket-planter', 'reactive-glaze-planter'],
    seoTitle: 'Choosing the Right Plant Pot | VERDANT',
    seoDescription:
      'Compare pot sizes, drainage and materials (terracotta, ceramic, woven) before repotting a houseplant.',
    status: 'published',
  },
  {
    id: 'g-19',
    slug: 'outdoor-plant-care-hot-weather',
    title: 'Outdoor Plant Care in Hot Weather',
    excerpt: 'Mulch, morning water, shade cloth and knowing when to stop watering.',
    topic: 'Seasonal',
    readMinutes: 6,
    image: '/images/guides/seasonal.webp',
    intro:
      'In a Pakistani summer, heat stress and drying happen quickly. Containers are most vulnerable; in-ground plants have more buffer. The aim is to protect roots from heat and keep water available without drowning them.',
    sections: [
      {
        heading: 'Water and mulch',
        body: [
          'Water in the early morning so roots drink before evaporation peaks. For established garden plants, deep occasional watering is better than a daily sprinkle. Check that drainage still works in pots.',
          'Mulch with dried leaves, bark or compost to cool the soil surface and slow water loss.',
        ],
      },
      {
        heading: 'Protect from peak sun',
        body: [
          'Young plants and leafy tropicals may need 30–50% shade cloth during the hottest hours. Established olives, bougainvillea and cacti generally prefer full sun.',
          'Move pots off hot paving, which can radiate heat into the roots. Grouping them creates a little shade and humidity.',
        ],
      },
      {
        heading: 'Do less, carefully',
        body: ['In extreme heat, avoid these common mistakes.'],
        steps: [
          'Do not fertilise stressed plants.',
          'Do not repot in a heatwave.',
          'Do not water wilting plants blindly; check the soil first.',
          'Do not prune heavily; leaves shade the plant.',
        ],
        tip: 'Wilting at midday can be normal heat response. If the plant is still limp in the evening, check moisture.',
      },
    ],
    relatedSpecies: ['Olea europaea', 'Bougainvillea glabra', 'Hibiscus rosa-sinensis'],
    relatedProductSlugs: ['olive-tree', 'bougainvillea', 'moisture-meter', 'terracotta-drainage-pot'],
    seoTitle: 'Outdoor Plant Care in Hot Weather | VERDANT',
    seoDescription:
      'Protect outdoor and balcony plants from heat: morning watering, mulch, shade cloth and mistakes to avoid.',
    status: 'published',
  },
  {
    id: 'g-20',
    slug: 'simple-watering-schedule',
    title: 'Creating a Simple Watering Schedule',
    excerpt: 'A one-page system that adapts to season instead of fighting it.',
    topic: 'Watering',
    readMinutes: 5,
    image: '/images/guides/watering.webp',
    intro:
      'A schedule is useful only if it includes a check. Build a weekly rhythm that tells you which pots to inspect, not a fixed command to pour water into every one.',
    sections: [
      {
        heading: 'Set a weekly check, not a weekly pour',
        body: [
          'Choose one morning each week to walk the collection with a moisture meter or your finger. Water only the pots that are dry at their plant’s preferred depth.',
          'Keep a small note on your phone: plant name, date watered, and anything that changed. Patterns appear within a month.',
        ],
      },
      {
        heading: 'Adjust by season',
        body: [
          'Summer: check twice weekly, especially small terracotta pots and hanging baskets.',
          'Monsoon: check drainage first; humidity slows drying.',
          'Winter: check less often; most plants need far less water.',
        ],
        tip: 'Group plants by water need, so a weekly check takes minutes instead of an hour.',
      },
    ],
    relatedSpecies: ['Sansevieria', 'Spathiphyllum', 'Echeveria'],
    relatedProductSlugs: ['moisture-meter', 'brass-watering-can', 'liquid-plant-food'],
    seoTitle: 'Creating a Simple Watering Schedule | VERDANT',
    seoDescription:
      'Build a weekly plant watering check that adjusts for season, pot size and species instead of a fixed calendar.',
    status: 'published',
  },
];
