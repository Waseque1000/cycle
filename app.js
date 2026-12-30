const HERO_WORKSHOP_IMG =
  "https://lh3.googleusercontent.com/aida/ALJJyrDuGBfeSTNba9fdWDceBTi4Px8nNf5KOEGsIkTZrHo1Z16F7bvZxWhzGdG5Qh_G_1K3p2MsZFWcMxTJyUbaOc_5dVrKYrwX_wJAvowfy1qJ3YDdUwhDPbBzilC20AHD-tNiMLloLCAKAcvMkoFLl4mHcHlAboJskSkYpn4zTPKVY2koAONs3tD4kKPNtZrTnxvSeIEkksX8pEsKZU55E3tv9dPF6vfPXIoCm_6xORYRonjF-e0U5Q";

const ARTICLES = [
  // MOTORCYCLE (10)
  {
    slug: "motorcycle-maintenance-checklist",
    silo: "motorcycle",
    category: "Motorcycle Maintenance",
    title: "Motorcycle Maintenance Checklist: Pre-Ride & Seasonal Routine",
    excerpt:
      "A structured pre-ride, weekly, and seasonal motorcycle maintenance checklist covering tires, chain, fluids, brakes, and controls.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDuxMfoQGp6i-oxLWyLahKRn1wg8kEtB3z_DjLzifHqKy-AxaASnt2tGk2AmWFkCZ6FGfZa8hn446AFb8fyS4EJfbirk_yR9G5mT0qaMT2lR6eU9_auUeS65bkUZmFIaWcoxvM3bAJRXT_ZLCWTqLyN655Wm1KL0oweKlMerM5B12SQhUrrArQ6yDqiUjrSMkgOm1znMAVyWZv4Be0jq8q_vHSSKdHxCdSQ8HvYuWuIHMrqqJa6aMTJK1gqdEiV",
    imageAlt: "Motorcycle on a rear paddock stand in a home garage",
    readTime: "8 min read",
    published: "2026-11-12",
    updated: "2026-12-18",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Metric socket set", "Tire pressure gauge", "Flashlight", "OEM Owner's Manual"],
    safety:
      "Never inspect with a hot exhaust or running engine. Verify exact tire pressures, fluid grades, and torque specs in your OEM manual.",
    steps: [
      "Check cold tire tread and pressure against your manual.",
      "Verify smooth throttle snap-back and brake lever feel.",
      "Test headlight, brake lights, and turn signals.",
      "Inspect chain cleanliness, lube film, and slack.",
      "Check oil sight glass and coolant level on level ground.",
    ],
    mistakes: ["Checking tire pressure hot after a highway ride."],
    faqs: [
      {
        q: "How often should I run this checklist?",
        a: "Do a 2-minute visual check before every ride and a bench check monthly.",
      },
    ],
    sources: ["MSF T-CLOCS Standard", "OEM Service Manual"],
  },
  {
    slug: "how-to-clean-and-lubricate-motorcycle-chain",
    silo: "motorcycle",
    category: "Motorcycle Maintenance",
    title: "How to Clean and Lubricate a Motorcycle Chain Without Damaging O-Rings",
    excerpt:
      "Step-by-step motorcycle chain care using safe cleaners, grunge brushes, and proper lubrication intervals.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDEk6aSyGLL_e6Q1NZgyPYwf7gIh_GhSOuBDn1bjoAURpITnXEyPbXePy7m2YvHtX09diQWC24_kucwvvzC_cyN4ClK96NDrIR8HKt9eN5v5hjxPg88mdyWkVeUY4NOxEdtoZs4LUUms-Kh-hYU14Bl8l13jBKABsHvL1tQjnSr_-sDXtOl1PQjn93bPwMjkTPo2qWucF_-81-hEQtjcFywlgB0NqcTkmUBmjfHX1Vq_omEcyI2Twhjk2s",
    imageAlt: "Cleaning and lubricating a motorcycle drive chain",
    readTime: "6 min read",
    published: "2026-10-28",
    updated: "2026-12-10",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Rear paddock stand", "O-ring safe cleaner", "Chain brush", "Rags"],
    safety:
      "NEVER clean or lube a motorcycle chain with the engine idling in gear. Rotate the rear wheel by hand only.",
    steps: [
      "Lift rear wheel on a paddock stand in neutral.",
      "Shield tire and rotor with cardboard.",
      "Scrub gently with O-ring-safe cleaner and nylon brush.",
      "Wipe dry and let solvent evaporate.",
      "Apply lube to the inside run while spinning by hand.",
    ],
    mistakes: ["Using high-pressure washers directly on chain seals."],
    faqs: [{ q: "Warm or cold chain?", a: "Slightly warm after a ride helps lube penetrate rollers." }],
    sources: ["DID & RK Chain Technical Bulletins"],
  },
  {
    slug: "how-to-check-motorcycle-chain-slack",
    silo: "motorcycle",
    category: "Motorcycle Repair",
    title: "How to Check Motorcycle Chain Slack Accurately",
    excerpt:
      "Learn where to measure chain free play, how to spot tight spots, and why alignment marks matter.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC_i42NT82jclJVs9k_Kw3V_bnCAfQ11uReUiD6orH7t-P43QoGoaSgLgN1iw2d6dnv-rVC76AhRInXBm4dFpNvHRu1ScFMGncuywv3P8ip0qdYECBoGbgOdWRvyUaRCLgMAJvcE6kDb_rCBboCK4AnAZDaQpOhxSbVC0n75kLoOEKdnUHNJw1h__c3cMY-sHSlQYv5xsTEbJIz_sPvZm9paHDUNtVVZl_x18cLrTTB1OmAJH-BZWO0Yg",
    imageAlt: "Measuring motorcycle chain slack with a metric ruler",
    readTime: "5 min read",
    published: "2026-10-14",
    updated: "2026-12-02",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Metric ruler", "Torque wrench", "Axle wrenches"],
    safety: "Torque the rear axle nut to factory specification and reinstall any cotter pin.",
    steps: [
      "Verify whether your manual specifies side-stand or paddock-stand measurement.",
      "Find the tightest spot in the chain.",
      "Measure vertical movement midway between sprockets.",
      "Adjust both sides evenly and torque axle nut to spec.",
    ],
    mistakes: ["Setting the chain too tight, overloading the countershaft bearing."],
    faqs: [
      {
        q: "Why are there tight spots?",
        a: "Uneven wear indicates it is time to replace chain and sprockets together.",
      },
    ],
    sources: ["OEM Factory Service Manual"],
  },
  {
    slug: "motorcycle-oil-change-guide",
    silo: "motorcycle",
    category: "Motorcycle Maintenance",
    title: "Motorcycle Oil Change Guide: Clean Service From Drain to Torque",
    excerpt:
      "Everything you need for a clean motorcycle oil and filter change without stripping drain threads.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrB3EsiMkv5Hv4qzOprNwcSzOx5vpoyXpAk5V8p3IFkuTmHvQ0s4UgVpJhNR3ajkMt9-bKmnttuJ3U6W9SXu8m3H0k9oE6I_ajj_QikjbhIKw_5XLB9wS47WrQ-r4_ItEyyXAoJQvEiQfe-jx8XKSV0-dGT1tvtp11X3KfmKCnTwkFhopwdz-wVG6nkMkr_BlptHY7kVHAJ-UigrLodNcvUrT7Ir5tNllQ_Jcm8q-iSRS5C1Nw9-xN5u",
    imageAlt: "Motorcycle engine oil change setup",
    readTime: "9 min read",
    published: "2026-09-22",
    updated: "2026-12-01",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Drain pan", "Torque wrench", "Filter wrench", "New crush washer"],
    safety:
      "Use only the JASO-rated oil specified in your manual—automotive friction-modified oils can cause wet clutch slip.",
    steps: [
      "Warm engine briefly, shut off, and stabilize bike.",
      "Drain oil and replace the crush washer.",
      "Torque drain plug to OEM spec.",
      "Oil new filter gasket and install to spec.",
      "Refill, check for leaks, and verify level.",
    ],
    mistakes: ["Over-tightening drain plugs without a torque wrench."],
    faqs: [{ q: "How often should I change oil?", a: "Follow your manufacturer's mileage or annual interval." }],
    sources: ["JASO T903 Standard"],
  },
  {
    slug: "motorcycle-tire-pressure-guide",
    silo: "motorcycle",
    category: "Motorcycle Maintenance",
    title: "Motorcycle Tire Pressure Guide: Cold Checks, Wear & Load",
    excerpt:
      "How cold tire pressure affects handling, braking grip, and tire longevity on street and touring motorcycles.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrABEFOiY9BxC_3i99973WpHia8-h-qa9SkW3RghkAarLbPl4A-KGHITzn8jm0oXFYKPgYUAOw6V69PPByDa5VnYtSnGFoACyVI3yg9a7GzVASJiXCT_9dyvz0RKLwmznusldnr6_BVkR7nfYook7w6bkL8e-tkFDlTtT2EOVxqsnzwdupzSUUkCTBe3iqtHCrwIPjW4GXzeUAwAF86kAHO9Ac42PMrynO773Sibf27MqKbYnb5ZB29i6ikl",
    imageAlt: "Checking motorcycle front tire pressure with dial gauge",
    readTime: "6 min read",
    published: "2026-09-10",
    updated: "2026-11-29",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Precision tire gauge", "Pump", "Tread depth gauge"],
    safety: "Use cold pressures from your swingarm placard or manual—not the sidewall max.",
    steps: [
      "Let tires cool to ambient temperature.",
      "Measure pressure squarely on the valve stem.",
      "Adjust to OEM spec for solo or loaded riding.",
    ],
    mistakes: ["Inflating to sidewall maximum rating."],
    faqs: [{ q: "Does weather change pressure?", a: "Yes, check weekly during seasonal temperature swings." }],
    sources: ["OEM Swingarm Placard"],
  },
  {
    slug: "motorcycle-battery-maintenance",
    silo: "motorcycle",
    category: "Motorcycle Troubleshooting",
    title: "Motorcycle Battery Maintenance & Smart Charger Setup",
    excerpt:
      "Keep AGM, flooded, and lithium powersports batteries healthy with proper testing and tender habits.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAsYbAG8pzchOC3Nhssav_WMFsHVyNwAIWwTtHh1msHuATGdnMlDQNL2-wGlcUKir8sw6j4cMEb0AaFbRLZGlbs72aSK-Da-NT7_4Us34KPADb6NOJnVKiQjIKHVWlSjCg3MKejuSFt5WRHONxaUiy78o2qrFYObl10hSU98sUF22rA3VWrwGmObRsZGohwS95UQg_f1j7hiX14Tb6dkljV161aBu_irSCu5whqBJZWU40qCnoLFOc_8hM",
    imageAlt: "Motorcycle battery testing with multimeter",
    readTime: "7 min read",
    published: "2026-08-30",
    updated: "2026-11-18",
    author: "Elena Rostova",
    reviewer: "Marcus Vance",
    tools: ["Digital multimeter", "Chemistry-matched smart charger"],
    safety:
      "Disconnect negative first, reconnect last. Never use a lead-acid desulfator on a lithium battery.",
    steps: [
      "Confirm battery chemistry.",
      "Clean terminals and check tightness.",
      "Test resting voltage and connect a compatible tender.",
    ],
    mistakes: ["Using the wrong charger mode on LiFePO4 batteries."],
    faqs: [{ q: "Leave tender plugged in all winter?", a: "Yes, if matched to your battery chemistry." }],
    sources: ["Powersports Battery Technical Manual"],
  },
  {
    slug: "motorcycle-wont-start-troubleshooting",
    silo: "motorcycle",
    category: "Motorcycle Troubleshooting",
    title: "Motorcycle Won't Start? A Logical 6-Step Diagnostic Flow",
    excerpt:
      "Systematically rule out kill switches, kickstand interlocks, battery voltage, and fuel before calling a tow.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDgA0qtOLWydqZKlFG-bE-Xz6yE2QdV_frOWcB_b40O4OTWoJid9bK7anB11H9pKlMMCTKU4w9kMGPC56jVoiETZfJMXqYLaAEvSMIeDR0U3EW8lZQOKB50gWfmtLEOydfCWnE59FC9E10lnNrqY3hhf8MTd6HedarmnWA-1UGP8oY0wD3tGLRq535qbThrDwE2rRoFi8TOOL86LN3efe2Z5tS04pkFx-Zxvmne1jnlRpLnVwP6fLR6zw",
    imageAlt: "Motorcycle cockpit controls and switches",
    readTime: "7 min read",
    published: "2026-08-15",
    updated: "2026-11-12",
    author: "Elena Rostova",
    reviewer: "Marcus Vance",
    tools: ["Multimeter", "Spare fuses", "Wiring diagram"],
    safety: "Ensure neutral before testing starter circuits.",
    steps: [
      "Check kill switch, neutral, and sidestand switch.",
      "Listen for fuel pump prime.",
      "Measure battery voltage during cranking.",
      "Inspect main and ignition fuses.",
    ],
    mistakes: ["Overheating the starter relay by cranking a weak battery."],
    faqs: [{ q: "What is rapid clicking?", a: "Usually low battery voltage or loose terminal." }],
    sources: ["OEM Troubleshooting Flowcharts"],
  },
  {
    slug: "motorcycle-brake-inspection",
    silo: "motorcycle",
    category: "Motorcycle Repair",
    title: "Motorcycle Brake Inspection: Pads, Rotors & Fluid Health",
    excerpt:
      "Spot worn brake pads, glazed rotors, and moisture-contaminated fluid before stopping power fades.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCkXAepvQ0XPB-z6_xWKzx0NUjniAdWcB8geCsWjMHRdu5-h1JvsnjGvi-RliZzc2UJG8SfzMZsvG5A83BS6g4cpPPLPO2FsW646ajL5zYLRH5vKflVNV70dmYA5wqAIPvrvolizb3G9K7CYdf9up0dHvkjyMikHjV7xx23sKzE4CixSSobL1xWOY4jTvDn9GdNSZR64VimAI8DN2JSd3RcKAYLC-OPBGge6SncEDya4Y5km0aT90Bct-D2",
    imageAlt: "Inspecting motorcycle front disc brake rotor",
    readTime: "7 min read",
    published: "2026-08-01",
    updated: "2026-11-05",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Flashlight", "Brake cleaner", "Vernier caliper"],
    safety: "Brake fluid damages paint. Check minimum rotor thickness in your manual.",
    steps: [
      "Inspect pad thickness against wear grooves.",
      "Check rotors for scoring or pulsing.",
      "Inspect fluid color and hose fittings.",
    ],
    mistakes: ["Mixing DOT 5 silicone with DOT 3/4/5.1."],
    faqs: [{ q: "Flush interval?", a: "Follow your OEM periodic maintenance schedule." }],
    sources: ["OEM Brake Specifications"],
  },
  {
    slug: "motorcycle-storage-checklist",
    silo: "motorcycle",
    category: "Motorcycle Workshop",
    title: "Motorcycle Storage Checklist for Off-Season Protection",
    excerpt:
      "Prepare your motorcycle for weeks or months of storage so it fires up cleanly in spring.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDQdQsLKfylQql4VPk225bMzTWV37TuwwNdghORCNKsLXBOdTfnVxskgW3iCG8WuJIKtz1dR3fbv0u3TguhE8NkSWFFx-sq2cGbEz1ej6F_2ljj3hq-gAOmR_MzXl8NJam8vjCGaXQuJXUAtMomtWV0u3PEtUF3j0UROgaqon5qOrq6CqKETU7ZmIyFPn2Lw2bK36T6DBxz1svGfghTl-bixG8wGuJQ4MiHZgMzwDAMWWwuEg8I-_qdQJ8U",
    imageAlt: "Motorcycle prepared for winter storage",
    readTime: "6 min read",
    published: "2026-07-19",
    updated: "2026-10-28",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Fuel stabilizer", "Smart tender", "Breathable cover"],
    safety: "Never run an engine inside a closed garage.",
    steps: [
      "Wash, dry, and lube chain.",
      "Change oil if due.",
      "Add fuel stabilizer and connect smart tender.",
    ],
    mistakes: ["Idling for 2 minutes weekly in winter (creates condensation)."],
    faqs: [{ q: "Breathable cover?", a: "Yes—plastic tarps trap moisture." }],
    sources: ["OEM Storage Guidelines"],
  },
  {
    slug: "motorcycle-maintenance-by-mileage",
    silo: "motorcycle",
    category: "Motorcycle Workshop",
    title: "Motorcycle Maintenance by Mileage & Keeping a Maintenance Book",
    excerpt:
      "Track break-in, minor, and major intervals—plus why keeping a motorcycle maintenance book and dialing in motorcycle ergonomics pays off.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDIOSOU6hYL1ztA6FvRLx17V9Rq_pdpIjd5pPVSDT6MhTm2OCZxGMjOf4YNIeqINFiluzfGoBLiq-E5y4eZLFZWsj7N34am2nqGy-sydqkKQPWJ56Ns3o3hbqShTVX-86bOLWFibQgos5Xfb3bQ17_NFc_CyDgqgg-HxLmS35atpT1VAC53mXb8eC65OnXAvmsjMqhz9xTobxxWx_LkhyMlOsliy3Pz8SLKlBjlkftfG2GB4qbCEDKesHKa5zq5uw",
    imageAlt: "Modern motorcycle TFT odometer display",
    readTime: "8 min read",
    published: "2026-07-02",
    updated: "2026-10-15",
    author: "Marcus Vance",
    reviewer: "Elena Rostova",
    tools: ["Motorcycle maintenance book", "OEM Service Manual"],
    safety: "Service intervals vary widely by engine architecture; follow your model's chart.",
    steps: [
      "Copy your OEM mileage & time intervals into a dedicated motorcycle maintenance book.",
      "Log fluid grades, part numbers, and torque checks.",
      "Record motorcycle ergonomics adjustments like lever reach and bar angle.",
    ],
    mistakes: ["Forgetting time-based items like brake fluid and tire age."],
    faqs: [{ q: "Why a physical logbook?", a: "It speeds up future wrenching and proves care at resale." }],
    sources: ["OEM Periodic Charts"],
  },

  // BICYCLE (10)
  {
    slug: "bicycle-maintenance-checklist-beginners",
    silo: "cycling",
    category: "Bicycle Maintenance",
    title: "Bicycle Maintenance Checklist for Beginners: The ABC Quick Check",
    excerpt:
      "Master the essential bike maintenance checklist every cyclist should know before rolling out.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAEBof9xTkNPFYW_JFcyRk4gs-YtIz5oAgvIOAocfa_AALPYTXpR4Ok8kXsg7CcvdRhYazX-sSJiXq5gcj6IVrY08fZ9xdrHl6HzpCkgl4nIZTPNvLP-6YVsEZ_72K0YAKgtB6WXoE0Bp99jLo-9LitPxjtR0Yqmq7_Bv4B8NkJ59SbSAOfQI_VGGIsUtNA5I80bvWZQjdgimLJZlBDWntmmLGg1qKKn5mixcTmBoIesDNuBJWv5FnwavDsObQtJTk",
    imageAlt: "Commuter bicycle beside workshop bench",
    readTime: "7 min read",
    published: "2026-11-15",
    updated: "2026-12-20",
    author: "Claire Bennett",
    reviewer: "Devon Ortiz",
    tools: ["Floor pump with gauge", "Hex keys", "Chain lube"],
    safety: "Never ride with a loose stem or brake lever that pulls to the bar.",
    steps: [
      "Air: Check tire pressure with a gauge.",
      "Brakes: Test firm lever feel.",
      "Chain: Spin cranks backward to check smoothness.",
      "Quick: Confirm thru-axles and seatpost clamp are secure.",
    ],
    mistakes: ["Guessing tire pressure by squeezing."],
    faqs: [{ q: "How often?", a: "ABC check every ride; deeper bike maintenance schedule monthly." }],
    sources: ["ABC Quick Check Standard"],
  },
  {
    slug: "how-to-clean-a-bike-chain",
    silo: "cycling",
    category: "Bicycle Maintenance",
    title: "How to Clean a Bike Chain and Drivetrain in 15 Minutes",
    excerpt:
      "Quiet shifting and longer cassette life start with clean chain rollers—here is the mess-free method.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBFtVu7XUBK2UI2vrUrFaVBmgHMRXJt-lUBBFsYwj5wnBNGDuwEBZ_5vInGGIHhMOb3xhb6Fk2NK3jDf-Y6TsL3xvvJStb_oB861YB3ktDOIirDE1I31QuGoyaDn0Zw6uAvTJZ-PT_oRFZMRDiLZducqTm3HQwWrkhx_8hg_n-rPQHAxIwSLsGlYYZHt5D18nCBSflnPlsGsue-AV8Py6E3I4zYNZygo71pSm-ebytEF6zr78n3fW3N2qw",
    imageAlt: "Brushing a bicycle cassette and chain",
    readTime: "6 min read",
    published: "2026-10-30",
    updated: "2026-12-11",
    author: "Claire Bennett",
    reviewer: "Devon Ortiz",
    tools: ["Repair stand", "Bio degreaser", "Drivetrain brush", "Chain lube"],
    safety: "Keep degreaser and lube strictly away from disc brake rotors.",
    steps: [
      "Mount bike on stand.",
      "Apply degreaser and scrub chain and cassette.",
      "Rinse gently, dry, and apply one drop per roller, then wipe excess.",
    ],
    mistakes: ["Spraying pressure washers into hub bearings."],
    faqs: [{ q: "Wet or dry lube?", a: "Dry for dust, wet for rain." }],
    sources: ["Drivetrain Care Guides"],
  },
  {
    slug: "how-to-measure-bicycle-chain-wear",
    silo: "cycling",
    category: "Bicycle Repair",
    title: "How to Measure Bicycle Chain Wear Before It Ruins Your Cassette",
    excerpt:
      "A simple chain checker gauge saves expensive cassettes and chainrings—learn when to swap.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDw6N5hw5r-VkZBrQYc-Lls8t3mFW4EtAt8dK7poispDxQRpEx1j1_PdrG-ctwnT0muRT9ME5cjj9NKUCvzcE4Y3VqgVGgnzUi70AtlAGZ4bFZD5LpFVq6TAZYejSONUhqNVE8xAV3q960YgA0vEqkllU0RdBAXnXfxWbYyq0i19dbNFwFpumkLlWOC3JI212FgwEkyR6URCaWKu17yWzVT_ODhdjWkDjZlFEZXgFc_BpOkAGXqFM9M_w",
    imageAlt: "Bicycle chain wear indicator gauge on road bike chain",
    readTime: "5 min read",
    published: "2026-10-16",
    updated: "2026-12-03",
    author: "Devon Ortiz",
    reviewer: "Claire Bennett",
    tools: ["Chain wear indicator", "Master link pliers"],
    safety: "A severely worn chain can skip under hard pedaling.",
    steps: [
      "Shift into big ring and middle cog.",
      "Drop chain checker into links.",
      "Replace chain per drivetrain speed threshold.",
    ],
    mistakes: ["Waiting until gears skip."],
    faqs: [{ q: "Does metal stretch?", a: "No, pins and rollers wear." }],
    sources: ["Chain Wear Reference"],
  },
  {
    slug: "how-to-fix-a-flat-bike-tire",
    silo: "cycling",
    category: "Bicycle Repair",
    title: "How to Fix a Flat Bike Tire at Home or on the Roadside",
    excerpt:
      "Confidently remove your wheel, inspect the tire casing for thorns, and seat a fresh tube.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDBiq3u_jLK8aBSEoUdsF_uwW-VK5jXx-ONhxzJy_fDdWJP8_Q7GFq1-AE4XfYQZIbJvlhyjLT-2YImu4rWup1WtIz2FwMoQyX89QbIwniz3kQUBQqSmcjTmHiJXZpAkDUI76uBdNUv6ge0DSMVJUR_NVyVFBiSuLCwxIqgn3z3PRtBPHYDP0ltffUNQK6r3hBzDUzNHEXEYOua4xeDJRuYWpDzz5uyVcN7k409zVdd7x5no8XEGKc",
    imageAlt: "Removing a bicycle tire with tire levers",
    readTime: "7 min read",
    published: "2026-10-02",
    updated: "2026-11-28",
    author: "Claire Bennett",
    reviewer: "Devon Ortiz",
    tools: ["Plastic tire levers", "Spare tube", "Floor pump"],
    safety:
      "Never use metal screwdrivers as levers; never squeeze hydraulic levers with the wheel out.",
    steps: [
      "Shift to smallest cog and remove wheel.",
      "Unseat one bead with plastic levers.",
      "Inspect inside tire for thorns.",
      "Install slightly inflated tube and seat bead by hand.",
    ],
    mistakes: ["Not removing the thorn stuck in the casing."],
    faqs: [{ q: "Tube or patch?", a: "Carry a spare tube plus patches." }],
    sources: ["Bicycle Maintenance and Repair Standards"],
  },
  {
    slug: "why-bicycle-disc-brakes-rub",
    silo: "cycling",
    category: "Bicycle Repair",
    title: "Why Bicycle Disc Brakes Rub (and How to Center Calipers)",
    excerpt:
      "Eliminate rotor ping and drag by checking wheel seating, piston retraction, and caliper alignment.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBVlL2232jpKr6Hk1U_P6oGQXp4PWgV2SBC920_X6_c9y9nHDVXiJ8QytLtoq8lvMDVfxxTge8M2anRBfdt4KZlVBwuUPzGU8V_rr1FXsXYNeBbcgnlXVpSlix3QiEAbQ9utRuvlhqfZhYa01pEbp8QPYStE61X8OgDCPlJQvSXDjW5XNxi3jTek0a9Hl7v9HdUeVAszNvMvVk7Ufrlfnwd8SRzhV2XyAfij6aEJWz4mO_AFRzoqH7EUg",
    imageAlt: "Bicycle hydraulic disc brake caliper",
    readTime: "6 min read",
    published: "2026-09-18",
    updated: "2026-11-20",
    author: "Devon Ortiz",
    reviewer: "Claire Bennett",
    tools: ["5mm hex or T25", "Torque wrench"],
    safety: "Torque caliper bolts to frame/fork spec; avoid touching rotors.",
    steps: [
      "Confirm wheel is seated fully.",
      "Sight rotor gap against white paper.",
      "Loosen caliper bolts, squeeze lever, and torque evenly.",
    ],
    mistakes: ["Prying ceramic pistons with metal tools."],
    faqs: [{ q: "Why rub after climbs?", a: "Heat expansion reveals tight alignment." }],
    sources: ["Hydraulic Disc Manuals"],
  },
  {
    slug: "how-to-adjust-bicycle-gears",
    silo: "cycling",
    category: "Bicycle Repair",
    title: "How to Adjust Bicycle Gears: Indexing, Limits & B-Tension",
    excerpt: "Fix sluggish shifting and chain noise using barrel adjusters and H/L limit screws.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCSfVYkdNoNzUdbbkfx5FolN6p1V8wxrRSPzn1bp8h_-2HzfyC0uxjaidYZUkdjx2AwjUHC2eKcZ9bB6LxTFI4CTBY5KjDvW7hlRH-kuWAIWUFMMlisEMe7_Noii3KCXUV_eK1u47ne2-6huY9sOSJmHjXnVjYi5EA2svQeaz9yengSei-GTBCWeHOdyAFJ5aT803tcRVvBEQVZ8acSoaADscN8IuJC1zFX3wa9G6cHxh8_X5qUCPsTDZ8",
    imageAlt: "Adjusting bicycle rear derailleur barrel adjuster",
    readTime: "8 min read",
    published: "2026-09-05",
    updated: "2026-11-15",
    author: "Devon Ortiz",
    reviewer: "Claire Bennett",
    tools: ["Repair stand", "Hex/Phillips drivers"],
    safety: "Make quarter-turn adjustments safely on a stand.",
    steps: [
      "Check derailleur hanger straightness.",
      "Set H limit on smallest cog.",
      "Tune cable tension via barrel adjuster.",
      "Verify L limit prevents overshift.",
    ],
    mistakes: ["Turning limit screws instead of barrel adjuster."],
    faqs: [{ q: "Middle cogs hesitate?", a: "Check for a bent hanger or frayed cable." }],
    sources: ["Derailleur Adjustment Guide"],
  },
  {
    slug: "bike-maintenance-after-rain",
    silo: "cycling",
    category: "Bicycle Maintenance",
    title: "Bike Maintenance After Rain: 10-Minute Wet Ride Recovery",
    excerpt: "Prevent rusted chains and gritty brake tracks with a quick post-rain drying routine.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDiq2jOvi7tgW-Ovh13myBxq2FX9AfC71NuGGKbs6olYc4-yuX3ZEwzpoo5khOBjfjVMxMk7Ev3QBna6L8WTFCv1g7FiJoVGIMkcjVpLWNiKB4IeD8ySn5CCue_ryCdQojoMSMbu6sInDsS1qu2t9veoYiO0qygoxD5ozOgUTdHZs4EEMCoQMkUaOF_hmMBj1OJ5ai-Krb6W_oayllHgbROEtwhvIjy1z9RG0Z--Rf4-bBpc-HL0MQ",
    imageAlt: "Wiping a road bike dry after rain",
    readTime: "5 min read",
    published: "2026-08-24",
    updated: "2026-11-10",
    author: "Claire Bennett",
    reviewer: "Devon Ortiz",
    tools: ["Microfiber towels", "Wet-weather lube"],
    safety: "Check brake pads for embedded road grit.",
    steps: [
      "Shed standing water.",
      "Wipe frame, rotors/rims, and drivetrain.",
      "Dry chain and apply fresh lube.",
    ],
    mistakes: ["Storing a wet bike without drying the chain."],
    faqs: [{ q: "Seatpost care?", a: "Periodically clean and re-grease/paste." }],
    sources: ["All-Weather Commuter Care"],
  },
  {
    slug: "road-bike-maintenance-schedule",
    silo: "cycling",
    category: "Road Bike",
    title: "Road Bike Maintenance Schedule: Weekly, Monthly & Annual Care",
    excerpt: "A practical bike maintenance schedule for road cyclists covering tires, cables, and bearings.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrB31_gCJgtDGa-4R0y_GbG1yY_fowSfmVrl1mW_pzjxvd8l4yXM7rFW_YTFYjpMkyUzG7ejwFI9ZmZXei1BZSs5S3NkLe_SkHQuMuS14bykmgyBLe3quTCPjhrx4NnjZFDji8RWxLGyfrmn8IZ11msRQTi_C1NNFq0hiKfYlQaPW6RvoytsOzQzkOuAzIwe3Gm0aFnXpPxU8gVZkmH8AlMmI2blxNL8msnSlb8iZsswkh032ycr_imqW9r_SQ",
    imageAlt: "Road bike in workshop with maintenance notebook",
    readTime: "7 min read",
    published: "2026-08-10",
    updated: "2026-11-01",
    author: "Claire Bennett",
    reviewer: "Devon Ortiz",
    tools: ["4–6 Nm torque key", "Floor pump", "Chain checker"],
    safety: "Always use a calibrated torque wrench on carbon bars, stems, and seatposts.",
    steps: [
      "Weekly: Tire pressure & chain wipe.",
      "Monthly: Chain wear, brake pads, cockpit torque.",
      "Annually: Cables/bleed, bearings, bar tape.",
    ],
    mistakes: ["Tightening carbon bolts by feel."],
    faqs: [{ q: "Bar tape interval?", a: "Annually, to inspect aluminum bars for sweat corrosion." }],
    sources: ["Road Preventive Maintenance"],
  },
  {
    slug: "mountain-bike-suspension-maintenance",
    silo: "cycling",
    category: "Mountain Bike",
    title: "Mountain Bike Suspension Maintenance: Stanchions, Sag & Service",
    excerpt: "Keep your fork and shock plush with post-ride stanchion care and OEM service intervals.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrB5CvzE_vnvkGLnyAxZoeFhHZsOZ7-X2x44Pw-VWLqiLv4QFguE8g0n2vK1-J2JbPaziG32ZmZzh8DsUSHqV0jsI8bP__4I5sG6ryXmoixFQiBK-fyOk54zlPWBXghyG0LS4cr7wBi1wHrM7SVKzhtYlZ17V6Oz-MPZ0FteX_4JuCi6jYKW1ODMPJxAgD29WbyBDe1Ds2lj59ot96YcxMTti4NDV8VTKs-h_4f1sLSFfMTaqx963Xzr4eLUw5k",
    imageAlt: "Mountain bike suspension fork and shock pump",
    readTime: "7 min read",
    published: "2026-07-28",
    updated: "2026-10-20",
    author: "Devon Ortiz",
    reviewer: "Claire Bennett",
    tools: ["Shock pump", "Lint-free cloth"],
    safety: "Release air pressure per OEM manual before opening lowers.",
    steps: [
      "Wipe stanchions after every ride.",
      "Check sag with a dedicated shock pump.",
      "Follow 50h/100h OEM service intervals.",
    ],
    mistakes: ["Spraying chain lube on fork seals."],
    faqs: [{ q: "Regular pump?", a: "No, use a zero-loss shock pump." }],
    sources: ["Suspension Service Manuals"],
  },
  {
    slug: "ebike-battery-care",
    silo: "cycling",
    category: "E-Bike Maintenance",
    title: "E-Bike Battery Care: Charging, Storage & Cold-Weather Range",
    excerpt: "Protect your e-bike battery with safe indoor charging habits and UL-certified practices.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBB37awGh3VkrpFFKYHT4wnrhPTsxdSf5teKnO1X8wAZNAIl4nNDxDiTUCCafaHSqUzfswFSWLCPDQmwdj-Spy_RsVqWONYMckR8W25YThLDkBYfCmcEBGmk6JOynwqbpLbEoZP1yEt8B2MHm4s2Yu4534MWXNLabCcTlT9Mmk6UBHLSqVuFBpxMhtjYhBwb00CUiBFXGTWcyBPqtNdXQWl-0NwHacD9t-xT4XF8ScRw1bbWiLN4g38ST4T1A",
    imageAlt: "Commuter e-bike battery on wooden bench",
    readTime: "6 min read",
    published: "2026-07-12",
    updated: "2026-10-08",
    author: "Claire Bennett",
    reviewer: "Devon Ortiz",
    tools: ["OEM charger", "Dry cloth"],
    safety: "Use only the OEM UL-certified charger. Never charge a damaged or freezing battery.",
    steps: [
      "Charge at room temperature.",
      "Store at partial charge for multi-week breaks.",
      "Keep mount contacts clean and dry.",
    ],
    mistakes: ["Leaving battery at 0% for months."],
    faqs: [{ q: "Winter range drop?", a: "Store battery indoors before riding." }],
    sources: ["UL 2849 & OEM Battery Manuals"],
  },
];

const TOOLS = [
  {
    silo: "motorcycle",
    category: "Motorcycle Tool Kits",
    title: "Metric Motorcycle Tool Roll",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA5rCPKVPZvnTRLqhpFfCT8z3_fCiHhmWpOKgujXq5g3sDZJIggYDkJP5oYqa58ICiaToy5tkDnP-VVEGSdIVOnUhnQDXhMth9qOBADlykiZgcIF_zj8G0nQ_vne1yriA7J-1hqfkz-HMMNnroE84Shhk5oSstWZsl9ERy85tSeOtC8vb3z3YzH-XJug1QHK9Bj1j_e54G8gKq-6nx0xuQOrqNFgJRj9fXvrJV7VPhATAl53KxXSAY8T1yQ7Go",
    imageAlt: "Metric wrenches and sockets",
    desc: 'Compact metric wrenches and 3/8" sockets for roadside and garage jobs.',
    verdict: "Essential baseline kit.",
    price: "Check current price",
  },
  {
    silo: "motorcycle",
    category: "Torque Wrenches",
    title: "Dual-Range Motorcycle Torque Wrench",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrB3EsiMkv5Hv4qzOprNwcSzOx5vpoyXpAk5V8p3IFkuTmHvQ0s4UgVpJhNR3ajkMt9-bKmnttuJ3U6W9SXu8m3H0k9oE6I_ajj_QikjbhIKw_5XLB9wS47WrQ-r4_ItEyyXAoJQvEiQfe-jx8XKSV0-dGT1tvtp11X3KfmKCnTwkFhopwdz-wVG6nkMkr_BlptHY7kVHAJ-UigrLodNcvUrT7Ir5tNllQ_Jcm8q-iSRS5C1Nw9-xN5u",
    imageAlt: "Motorcycle oil service",
    desc: "Click-type torque wrench for drain plugs, caliper bolts, and axles.",
    verdict: "Prevents stripped aluminum threads.",
    price: "Check current price",
  },
  {
    silo: "motorcycle",
    category: "Paddock Stands",
    title: "Heavy-Duty Rear Paddock Stand",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDuxMfoQGp6i-oxLWyLahKRn1wg8kEtB3z_DjLzifHqKy-AxaASnt2tGk2AmWFkCZ6FGfZa8hn446AFb8fyS4EJfbirk_yR9G5mT0qaMT2lR6eU9_auUeS65bkUZmFIaWcoxvM3bAJRXT_ZLCWTqLyN655Wm1KL0oweKlMerM5B12SQhUrrArQ6yDqiUjrSMkgOm1znMAVyWZv4Be0jq8q_vHSSKdHxCdSQ8HvYuWuIHMrqqJa6aMTJK1gqdEiV",
    imageAlt: "Motorcycle on paddock stand",
    desc: "Tubular steel stand with spool hooks and rubber paddles.",
    verdict: "Mandatory for chain care without a center stand.",
    price: "Check current price",
  },
  {
    silo: "bicycle",
    category: "Bike Repair Stands",
    title: "Folding Aluminum Bike Workstand",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCtMGD7RrWnItRiOU7fV9FMphyB11xw43oMYlTQj59Yw0imyRIokiI03i9zK3NYswFEj9H_xJhdKWyZRirhw8DFXBFi3o63SXesTqV82L2c35noTqpRu8_zcRlgGa7KUbtGl6xGJj96TvZn9qE47e8YwfYbko0C8tnD4JseMSE4-XUSjYsmwRcNuWbD-0PJvaSPyCXugFskAEEFxfO30AyN5edWxezldU9FD_H2BHKliEwXfbpYFsF8WAM",
    imageAlt: "Bicycle on repair stand",
    desc: "360° rotating clamp for road, gravel, and e-bikes.",
    verdict: "Makes drivetrain and gear tuning effortless.",
    price: "Check current price",
  },
  {
    silo: "bicycle",
    category: "Bike Multi-Tools",
    title: "16-Function Folding Multi-Tool",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC1hV2WSpx6pCNq7s3Gazd9YBTA0JITQuTL4Bt99BVMVfg1RwfzBDXy2dVjVkCzbnTrMrGmqpy5jUUJyXTABEIeewLEMUwkmq00g6LCN1tWvDki-t2zWYhFxhHNA5n0DRA3Xk3uvmPpMT_3pTL63FgkJOZ54PBILzYROh2n3MvAill4t5fG6RYZrx5qdEG3bqJFkaPeL8eDO1ybT7SlGf_tsy0q88K2HUT-V7FAPY7HatXC1lDLqhgpDHL32Cny",
    imageAlt: "Bicycle multi-tool and tire levers",
    desc: "Hex 2–8mm, Torx T25, and integrated chain breaker.",
    verdict: "Never ride without one.",
    price: "Check current price",
  },
  {
    silo: "bicycle",
    category: "Floor Pumps",
    title: "Dual-Valve Bicycle Floor Pump",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAEBof9xTkNPFYW_JFcyRk4gs-YtIz5oAgvIOAocfa_AALPYTXpR4Ok8kXsg7CcvdRhYazX-sSJiXq5gcj6IVrY08fZ9xdrHl6HzpCkgl4nIZTPNvLP-6YVsEZ_72K0YAKgtB6WXoE0Bp99jLo-9LitPxjtR0Yqmq7_Bv4B8NkJ59SbSAOfQI_VGGIsUtNA5I80bvWZQjdgimLJZlBDWntmmLGg1qKKn5mixcTmBoIesDNuBJWv5FnwavDsObQtJTk",
    imageAlt: "Bicycle floor pump",
    desc: "Oversized gauge with Presta/Schrader smart head.",
    verdict: "Cheapest performance upgrade in cycling.",
    price: "Check current price",
  },
];

const PAGES = {
  about: {
    title: "About Wrench & Wheel",
    body: `<p class="mb-4 leading-relaxed text-ink-soft"><strong>Wrench &amp; Wheel</strong> is an independent editorial journal covering bicycle maintenance and repair alongside motorcycle maintenance, ergonomics, and workshop tools—kept in separate silos for clarity.</p>`,
  },
  contact: {
    title: "Contact Editorial",
    body: `
      <p class="mb-4 text-ink-soft">Send topic suggestions or corrections via our demo form below.</p>
      <form id="contact-demo" class="max-w-[480px] flex flex-col gap-3" novalidate>
        <input class="w-full px-3.5 py-2.5 rounded-md border border-hairline-strong bg-ground text-ink text-[0.9rem] focus:outline-none focus:border-ink" id="c-name" placeholder="Name" />
        <input class="w-full px-3.5 py-2.5 rounded-md border border-hairline-strong bg-ground text-ink text-[0.9rem] focus:outline-none focus:border-ink" id="c-email" type="email" placeholder="Email" />
        <textarea class="w-full px-3.5 py-2.5 rounded-md border border-hairline-strong bg-ground text-ink text-[0.9rem] focus:outline-none focus:border-ink" id="c-msg" rows="4" placeholder="Message"></textarea>
        <button type="submit" class="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[0.88rem] font-semibold bg-ink text-ground hover:opacity-90 transition">Send (Demo)</button>
        <div class="text-[0.82rem] min-h-[1.2em]" id="c-out"></div>
      </form>
    `,
  },
  "editorial-policy": {
    title: "Editorial Policy",
    body: `<p class="mb-4 leading-relaxed text-ink-soft">Every tutorial is reviewed for safety and directs readers to official OEM manuals for torque, fluid, and pressure specs.</p>`,
  },
  "review-policy": {
    title: "Review Policy",
    body: `<p class="mb-4 leading-relaxed text-ink-soft">We never accept payment for positive reviews or publish fabricated lab ratings.</p>`,
  },
  "affiliate-disclosure": {
    title: "Affiliate Disclosure",
    body: `<p class="mb-4 leading-relaxed text-ink-soft">Wrench &amp; Wheel may earn commissions from qualifying purchases via Amazon Associates and partner links (demo placeholders in this prototype).</p>`,
  },
  privacy: {
    title: "Privacy Policy",
    body: `<p class="mb-4 leading-relaxed text-ink-soft">Only your theme preference is saved locally in your browser.</p>`,
  },
  terms: {
    title: "Terms & Conditions",
    body: `<p class="mb-4 leading-relaxed text-ink-soft">Content is informational; always follow OEM safety procedures.</p>`,
  },
};

const CHECKLIST_ITEMS = {
  moto: [
    "Cold tire pressure & tread check",
    "Throttle snap-back & brake lever feel",
    "Lights, horn & signals",
    "Drive chain lube & slack",
    "Oil sight glass & fork seals",
  ],
  bike: [
    "Air: Tire pressure check",
    "Brakes: Firm lever & zero rotor rub",
    "Chain: Smooth backpedal & lube",
    "Quick: Thru-axles & seatpost tight",
  ],
};

const state = {
  route: "home",
  slug: null,
  page: null,
  motoCat: "All",
  bikeCat: "All",
  toolFilter: "All",
  homeToolTab: "motorcycle",
};

const appRoot = document.getElementById("app-root");
const progressEl = document.getElementById("reading-progress");

function storyCard(a) {
  return `
    <article class="group flex flex-col">
      <a href="#article/${a.slug}" data-route="article" data-slug="${a.slug}" class="block aspect-[16/10] rounded-md overflow-hidden border border-hairline mb-3">
        <img src="${a.image}" alt="${a.imageAlt}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
      </a>
      <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1.5 inline-block">${a.category}</span>
      <h3 class="font-serif text-[1.08rem] font-semibold leading-[1.22] tracking-[-0.015em] mb-1.5 text-ink group-hover:text-accent-dark transition-colors">
        <a href="#article/${a.slug}" data-route="article" data-slug="${a.slug}">${a.title}</a>
      </h3>
      <p class="text-[0.87rem] text-muted mb-2.5 leading-relaxed">${a.excerpt}</p>
      <div class="text-[0.8rem] text-muted flex items-center gap-2 flex-wrap mt-auto">
        <span>${a.author}</span> · <span>${a.readTime}</span>
      </div>
    </article>
  `;
}

function toolCard(t) {
  return `
    <article class="bg-surface border border-hairline rounded-editorial overflow-hidden flex flex-col">
      <div class="aspect-[16/10] overflow-hidden border-b border-hairline">
        <img src="${t.image}" alt="${t.imageAlt}" loading="lazy" class="w-full h-full object-cover" />
      </div>
      <div class="p-[1.15rem] flex flex-col gap-2.5 flex-1">
        <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark inline-block">${t.category}</span>
        <h3 class="font-serif text-[1.22rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">${t.title}</h3>
        <p class="text-[0.86rem] text-muted leading-relaxed">${t.desc}</p>
        <div class="text-[0.84rem] px-3 py-2.5 bg-accent-soft border-l-[3px] border-accent text-ink">
          <strong>Verdict:</strong> ${t.verdict}
        </div>
        <div class="mt-auto flex justify-between items-center pt-2.5 border-t border-hairline">
          <span class="text-[0.78rem] text-muted">${t.price}</span>
          <a href="#page/affiliate-disclosure" data-route="page" data-page="affiliate-disclosure" class="inline-flex items-center px-3.5 py-[0.45rem] rounded-md text-[0.82rem] font-semibold bg-ink text-ground hover:opacity-90 transition">View (Demo)</a>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const dispatches = [ARTICLES[1], ARTICLES[11], ARTICLES[3], ARTICLES[13]];
  const motoLead = ARTICLES[0];
  const motoGrid = ARTICLES.filter((a) => a.silo === "motorcycle").slice(1, 4);
  const motoMost = ARTICLES.filter((a) => a.silo === "motorcycle").slice(4, 8);

  const bikeLead = ARTICLES[10];
  const bikeGrid = ARTICLES.filter((a) => a.silo === "cycling").slice(1, 4);
  const bikeMost = ARTICLES.filter((a) => a.silo === "cycling").slice(4, 8);

  const tools = TOOLS.filter((t) => t.silo === state.homeToolTab);

  return `
    <!-- Front Page Lead + Dispatch Rail -->
    <section class="pt-9 pb-12 border-b border-hairline">
      <div class="max-w-journal mx-auto px-5">
        <div class="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-9 items-start">
          <article>
            <a href="#article/${motoLead.slug}" data-route="article" data-slug="${motoLead.slug}" class="block aspect-[16/10] rounded-editorial overflow-hidden mb-[1.15rem] border border-hairline">
              <img src="${HERO_WORKSHOP_IMG}" alt="Modern motorcycle and bicycle workshop" class="w-full h-full object-cover" />
            </a>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1.5 inline-block">Cover Story · Workshop Journal</span>
            <h1 class="font-serif text-[clamp(2.1rem,3.8vw,3.15rem)] font-semibold leading-[1.16] tracking-[-0.015em] mb-2.5 text-ink">Keep Your Ride Running. Ride With Confidence.</h1>
            <p class="text-[1.08rem] text-muted max-w-[620px] mb-5 leading-relaxed">Practical maintenance guides, repair tutorials, and expert equipment advice for bicycle and motorcycle owners—written like a shop manual you actually enjoy reading.</p>
            <div class="flex gap-3 flex-wrap">
              <a href="#motorcycle" data-route="motorcycle" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[0.88rem] font-semibold bg-ink text-ground hover:opacity-90 transition">
                Explore Motorcycle Guides <i data-lucide="arrow-right" class="w-[15px] h-[15px]"></i>
              </a>
              <a href="#cycling" data-route="cycling" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[0.88rem] font-semibold border border-hairline-strong text-ink hover:bg-surface-alt transition">
                Explore Bicycle Guides <i data-lucide="arrow-right" class="w-[15px] h-[15px]"></i>
              </a>
            </div>
          </article>

          <aside class="lg:border-l lg:border-hairline lg:pl-7 border-t border-hairline pt-6 lg:border-t-0 lg:pt-0">
            <div class="font-sans text-[0.75rem] font-bold uppercase tracking-[0.1em] text-muted pb-2.5 border-b-2 border-ink mb-2">Latest Dispatches</div>
            ${dispatches
              .map(
                (d, idx) => `
              <a href="#article/${d.slug}" data-route="article" data-slug="${d.slug}" class="group grid grid-cols-[88px_1fr] gap-3.5 py-3.5 ${idx < dispatches.length - 1 ? "border-b border-hairline" : ""} items-start">
                <div class="w-[88px] h-[68px] rounded-[5px] overflow-hidden border border-hairline">
                  <img src="${d.image}" alt="${d.imageAlt}" loading="lazy" class="w-full h-full object-cover" />
                </div>
                <div>
                  <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-0.5 inline-block">${d.silo === "motorcycle" ? "Moto" : "Cycling"} · ${d.category}</span>
                  <h3 class="font-serif text-[1rem] font-semibold leading-[1.28] mb-1 text-ink group-hover:text-accent-dark transition-colors">${d.title}</h3>
                  <div class="text-[0.8rem] text-muted">${d.readTime} · ${d.published}</div>
                </div>
              </a>
            `
              )
              .join("")}
          </aside>
        </div>
      </div>
    </section>

    <!-- Department Topic Strip -->
    <div class="py-4 border-b border-hairline bg-surface">
      <div class="max-w-journal mx-auto px-5 flex items-center gap-2.5 flex-wrap">
        <span class="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-muted mr-1.5">Departments:</span>
        <a href="#motorcycle" data-route="motorcycle" data-cat="Motorcycle Maintenance" class="px-3.5 py-1.5 rounded-full border border-hairline text-[0.82rem] font-medium bg-ground text-ink hover:border-ink hover:bg-surface-alt transition">Motorcycle Maintenance</a>
        <a href="#cycling" data-route="cycling" data-cat="Bicycle Maintenance" class="px-3.5 py-1.5 rounded-full border border-hairline text-[0.82rem] font-medium bg-ground text-ink hover:border-ink hover:bg-surface-alt transition">Bicycle Maintenance</a>
        <a href="#tools" data-route="tools" data-toolfilter="motorcycle" class="px-3.5 py-1.5 rounded-full border border-hairline text-[0.82rem] font-medium bg-ground text-ink hover:border-ink hover:bg-surface-alt transition">Motorcycle Tools</a>
        <a href="#tools" data-route="tools" data-toolfilter="bicycle" class="px-3.5 py-1.5 rounded-full border border-hairline text-[0.82rem] font-medium bg-ground text-ink hover:border-ink hover:bg-surface-alt transition">Bicycle Tools</a>
        <a href="#motorcycle" data-route="motorcycle" data-cat="Motorcycle Workshop" class="px-3.5 py-1.5 rounded-full border border-hairline text-[0.82rem] font-medium bg-ground text-ink hover:border-ink hover:bg-surface-alt transition">Riding Ergonomics</a>
        <a href="#cycling" data-route="cycling" data-cat="Bicycle Repair" class="px-3.5 py-1.5 rounded-full border border-hairline text-[0.82rem] font-medium bg-ground text-ink hover:border-ink hover:bg-surface-alt transition">Repair &amp; Troubleshooting</a>
      </div>
    </div>

    <!-- Department 1: Motorcycle -->
    <section class="py-[3.25rem] border-b border-hairline">
      <div class="max-w-journal mx-auto px-5">
        <div class="flex items-baseline justify-between border-b-2 border-ink pb-2.5 mb-7 gap-4 flex-wrap">
          <div>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1 inline-block">/motorcycle/ Silo</span>
            <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-ink">Motorcycle Maintenance &amp; Workshop</h2>
          </div>
          <a href="#motorcycle" data-route="motorcycle" class="text-[0.86rem] font-semibold text-accent-dark inline-flex items-center gap-1 hover:underline">
            All 10 Motorcycle Guides <i data-lucide="arrow-right" class="w-[15px] h-[15px]"></i>
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-9 items-start">
          <div>
            <article class="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-6 pb-7 mb-7 border-b border-hairline items-center">
              <a href="#article/${motoLead.slug}" data-route="article" data-slug="${motoLead.slug}" class="block aspect-[16/10] rounded-editorial overflow-hidden border border-hairline">
                <img src="${motoLead.image}" alt="${motoLead.imageAlt}" loading="lazy" class="w-full h-full object-cover" />
              </a>
              <div>
                <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1.5 inline-block">${motoLead.category}</span>
                <h3 class="font-serif text-[1.28rem] font-semibold leading-[1.2] tracking-[-0.015em] mb-2 text-ink hover:text-accent-dark transition-colors">
                  <a href="#article/${motoLead.slug}" data-route="article" data-slug="${motoLead.slug}">${motoLead.title}</a>
                </h3>
                <p class="text-[0.93rem] text-muted mb-3 leading-relaxed">${motoLead.excerpt}</p>
                <div class="text-[0.8rem] text-muted flex items-center gap-2 flex-wrap">
                  <span>By ${motoLead.author}</span> · <span>${motoLead.readTime}</span>
                </div>
              </div>
            </article>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              ${motoGrid.map(storyCard).join("")}
            </div>
          </div>

          <aside class="bg-surface border border-hairline rounded-editorial p-5">
            <div class="font-sans text-[0.75rem] font-bold uppercase tracking-[0.1em] text-muted pb-2.5 border-b-2 border-ink mb-2">Most Read in Motorcycle</div>
            ${motoMost
              .map(
                (m, i) => `
              <a href="#article/${m.slug}" data-route="article" data-slug="${m.slug}" class="group flex gap-3.5 py-3 ${i < motoMost.length - 1 ? "border-b border-hairline" : "pb-0"} items-baseline">
                <span class="font-serif text-[1.35rem] font-bold text-accent leading-none shrink-0">0${i + 1}</span>
                <div>
                  <h4 class="font-serif text-[0.96rem] font-semibold leading-[1.25] mb-1 text-ink group-hover:text-accent-dark transition-colors">${m.title}</h4>
                  <span class="text-[0.76rem] text-muted">${m.readTime}</span>
                </div>
              </a>
            `
              )
              .join("")}
          </aside>
        </div>
      </div>
    </section>

    <!-- Department 2: Cycling -->
    <section class="py-[3.25rem] border-b border-hairline">
      <div class="max-w-journal mx-auto px-5">
        <div class="flex items-baseline justify-between border-b-2 border-ink pb-2.5 mb-7 gap-4 flex-wrap">
          <div>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1 inline-block">/cycling/ Silo</span>
            <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-ink">Bicycle Maintenance &amp; Repair</h2>
          </div>
          <a href="#cycling" data-route="cycling" class="text-[0.86rem] font-semibold text-accent-dark inline-flex items-center gap-1 hover:underline">
            All 10 Bicycle Guides <i data-lucide="arrow-right" class="w-[15px] h-[15px]"></i>
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-9 items-start">
          <div>
            <article class="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-6 pb-7 mb-7 border-b border-hairline items-center">
              <div>
                <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1.5 inline-block">${bikeLead.category}</span>
                <h3 class="font-serif text-[1.28rem] font-semibold leading-[1.2] tracking-[-0.015em] mb-2 text-ink hover:text-accent-dark transition-colors">
                  <a href="#article/${bikeLead.slug}" data-route="article" data-slug="${bikeLead.slug}">${bikeLead.title}</a>
                </h3>
                <p class="text-[0.93rem] text-muted mb-3 leading-relaxed">${bikeLead.excerpt}</p>
                <div class="text-[0.8rem] text-muted flex items-center gap-2 flex-wrap">
                  <span>By ${bikeLead.author}</span> · <span>${bikeLead.readTime}</span>
                </div>
              </div>
              <a href="#article/${bikeLead.slug}" data-route="article" data-slug="${bikeLead.slug}" class="block aspect-[16/10] rounded-editorial overflow-hidden border border-hairline">
                <img src="${bikeLead.image}" alt="${bikeLead.imageAlt}" loading="lazy" class="w-full h-full object-cover" />
              </a>
            </article>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              ${bikeGrid.map(storyCard).join("")}
            </div>
          </div>

          <aside class="bg-surface border border-hairline rounded-editorial p-5">
            <div class="font-sans text-[0.75rem] font-bold uppercase tracking-[0.1em] text-muted pb-2.5 border-b-2 border-ink mb-2">Most Read in Cycling</div>
            ${bikeMost
              .map(
                (m, i) => `
              <a href="#article/${m.slug}" data-route="article" data-slug="${m.slug}" class="group flex gap-3.5 py-3 ${i < bikeMost.length - 1 ? "border-b border-hairline" : "pb-0"} items-baseline">
                <span class="font-serif text-[1.35rem] font-bold text-accent leading-none shrink-0">0${i + 1}</span>
                <div>
                  <h4 class="font-serif text-[0.96rem] font-semibold leading-[1.25] mb-1 text-ink group-hover:text-accent-dark transition-colors">${m.title}</h4>
                  <span class="text-[0.76rem] text-muted">${m.readTime}</span>
                </div>
              </a>
            `
              )
              .join("")}
          </aside>
        </div>
      </div>
    </section>

    <!-- Tools & Workshop Gear Reviews -->
    <section class="py-[3.25rem] border-b border-hairline">
      <div class="max-w-journal mx-auto px-5">
        <div class="flex items-baseline justify-between border-b-2 border-ink pb-2.5 mb-7 gap-4 flex-wrap">
          <div>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1 inline-block">Equipment Desk</span>
            <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-ink">Tools &amp; Workshop Gear Reviews</h2>
          </div>
          <a href="#tools" data-route="tools" class="text-[0.86rem] font-semibold text-accent-dark inline-flex items-center gap-1 hover:underline">
            Full Buying Guide <i data-lucide="arrow-right" class="w-[15px] h-[15px]"></i>
          </a>
        </div>

        <div class="inline-flex border border-hairline rounded-md p-[3px] bg-surface mb-6">
          <button class="tab-btn px-4 py-1.5 rounded text-[0.85rem] font-semibold transition-colors ${state.homeToolTab === "motorcycle" ? "active" : ""}" data-hometool="motorcycle">Motorcycle Tools</button>
          <button class="tab-btn px-4 py-1.5 rounded text-[0.85rem] font-semibold transition-colors ${state.homeToolTab === "bicycle" ? "active" : ""}" data-hometool="bicycle">Bicycle Tools</button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          ${tools.map(toolCard).join("")}
        </div>
      </div>
    </section>

    <!-- Pre-Ride Checklist Banner & Newsletter Strip -->
    <section class="py-[3.25rem]">
      <div class="max-w-journal mx-auto px-5 flex flex-col gap-8">
        <div class="bg-forest-dark text-[#F2F1EC] rounded-editorial p-8 sm:p-9 flex items-center justify-between gap-8 flex-wrap border border-white/10">
          <div>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent mb-1.5 inline-block">Free Workshop Resource</span>
            <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-white mb-2">Printable Pre-Ride Maintenance Checklists</h2>
            <p class="text-[#C5CEC8] max-w-[560px] m-0">Separate motorcycle T-CLOCS and bicycle ABC Quick Check lists you can keep in your garage.</p>
          </div>
          <button class="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[0.88rem] font-semibold bg-accent text-[#17231F] hover:brightness-95 transition shrink-0" id="home-open-cl">Open Checklist</button>
        </div>

        <div class="bg-surface border border-hairline rounded-editorial p-7 sm:p-8 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1.5 inline-block">Weekly Dispatch</span>
            <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-ink mb-2">Subscribe to the Workshop Newsletter</h2>
            <p class="text-muted m-0">Seasonal bike maintenance schedules, motorcycle ergonomics notes, and new tool reviews.</p>
          </div>
          <form id="main-nl-form" novalidate class="flex flex-col gap-2">
            <div class="flex flex-col sm:flex-row gap-2">
              <input type="email" id="main-nl-email" placeholder="you@example.com" required class="w-full px-3.5 py-2.5 rounded-md border border-hairline-strong bg-ground text-ink text-[0.9rem] focus:outline-none focus:border-ink" />
              <button type="submit" class="inline-flex items-center justify-center px-5 py-2.5 rounded-md text-[0.88rem] font-semibold bg-ink text-ground hover:opacity-90 transition shrink-0">Subscribe</button>
            </div>
            <div class="text-[0.82rem] min-h-[1.2em]" id="main-nl-msg"></div>
          </form>
        </div>
      </div>
    </section>
  `;
}

function renderSilo(silo) {
  const isMoto = silo === "motorcycle";
  const cats = isMoto
    ? ["All", "Motorcycle Maintenance", "Motorcycle Repair", "Motorcycle Troubleshooting", "Motorcycle Workshop"]
    : ["All", "Bicycle Maintenance", "Bicycle Repair", "Road Bike", "Mountain Bike", "E-Bike Maintenance"];
  const activeCat = isMoto ? state.motoCat : state.bikeCat;
  const list = ARTICLES.filter((a) => a.silo === silo && (activeCat === "All" || a.category === activeCat));

  return `
    <section class="pt-10 pb-14">
      <div class="max-w-journal mx-auto px-5">
        <nav class="flex items-center gap-1.5 flex-wrap text-[0.8rem] text-muted mb-3.5">
          <a href="#home" data-route="home" class="hover:text-ink transition-colors">Front Page</a>
          <span>/</span>
          <span class="text-ink">${isMoto ? "Motorcycle" : "Cycling"}</span>
        </nav>

        <div class="flex items-baseline justify-between border-b-2 border-ink pb-2.5 mb-6 gap-4 flex-wrap">
          <div>
            <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1 inline-block">/${silo}/ Silo</span>
            <h1 class="font-serif text-[clamp(2.1rem,3.8vw,3.15rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-ink">${isMoto ? "Motorcycle Maintenance &amp; Repair" : "Bicycle Maintenance &amp; Repair"}</h1>
          </div>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${cats
            .map(
              (c) => `
            <button class="pill-btn px-3.5 py-1.5 rounded-full border border-hairline-strong bg-surface text-ink text-[0.82rem] font-medium hover:bg-surface-alt transition ${activeCat === c ? "active" : ""}" data-silocat="${silo}:${c}">${c}</button>
          `
            )
            .join("")}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${list.map(storyCard).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderTools() {
  const list = state.toolFilter === "All" ? TOOLS : TOOLS.filter((t) => t.silo === state.toolFilter);
  return `
    <section class="pt-10 pb-14">
      <div class="max-w-journal mx-auto px-5">
        <nav class="flex items-center gap-1.5 flex-wrap text-[0.8rem] text-muted mb-3.5">
          <a href="#home" data-route="home" class="hover:text-ink transition-colors">Front Page</a>
          <span>/</span>
          <span class="text-ink">Tools &amp; Equipment</span>
        </nav>

        <h1 class="font-serif text-[clamp(2.1rem,3.8vw,3.15rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-ink mb-2">Tools &amp; Equipment Buying Guide</h1>
        <p class="text-muted max-w-[640px] mb-5">Transparent workshop gear recommendations with affiliate disclosure (demo placeholders).</p>

        <div class="flex flex-wrap gap-2 mb-7">
          <button class="pill-btn px-3.5 py-1.5 rounded-full border border-hairline-strong bg-surface text-ink text-[0.82rem] font-medium hover:bg-surface-alt transition ${state.toolFilter === "All" ? "active" : ""}" data-tf="All">All</button>
          <button class="pill-btn px-3.5 py-1.5 rounded-full border border-hairline-strong bg-surface text-ink text-[0.82rem] font-medium hover:bg-surface-alt transition ${state.toolFilter === "motorcycle" ? "active" : ""}" data-tf="motorcycle">Motorcycle</button>
          <button class="pill-btn px-3.5 py-1.5 rounded-full border border-hairline-strong bg-surface text-ink text-[0.82rem] font-medium hover:bg-surface-alt transition ${state.toolFilter === "bicycle" ? "active" : ""}" data-tf="bicycle">Bicycle</button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${list.map(toolCard).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderArticle() {
  const a = ARTICLES.find((x) => x.slug === state.slug) || ARTICLES[0];
  const related = ARTICLES.filter((x) => x.silo === a.silo && x.slug !== a.slug).slice(0, 3);

  return `
    <article class="pt-8 pb-14">
      <div class="max-w-journal mx-auto px-5">
        <nav class="flex items-center gap-1.5 flex-wrap text-[0.8rem] text-muted mb-3.5">
          <a href="#home" data-route="home" class="hover:text-ink transition-colors">Front Page</a>
          <span>/</span>
          <a href="#${a.silo}" data-route="${a.silo}" class="capitalize hover:text-ink transition-colors">${a.silo}</a>
          <span>/</span>
          <span class="text-ink">${a.category}</span>
        </nav>

        <span class="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-accent-dark mb-1.5 inline-block">${a.category}</span>
        <h1 class="font-serif text-[clamp(2.1rem,3.8vw,3.15rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-ink max-w-[860px] mb-3">${a.title}</h1>
        <p class="text-[1.12rem] text-muted max-w-[740px] mb-3 leading-relaxed">${a.excerpt}</p>
        <div class="text-[0.8rem] text-muted flex items-center gap-2.5 flex-wrap mb-6">
          <span><strong class="text-ink">By</strong> ${a.author}</span> ·
          <span><strong class="text-ink">Reviewed by</strong> ${a.reviewer}</span> ·
          <span>${a.published}</span> ·
          <span>${a.readTime}</span>
        </div>

        <div class="aspect-[16/10] max-h-[460px] w-full rounded-editorial overflow-hidden border border-hairline mb-2">
          <img src="${a.image}" alt="${a.imageAlt}" class="w-full h-full object-cover" />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-10 py-8 items-start">
          <aside class="lg:sticky lg:top-[120px] bg-surface border border-hairline rounded-editorial p-[1.15rem]">
            <div class="font-sans text-[0.75rem] font-bold uppercase tracking-[0.1em] text-muted pb-2 border-b-2 border-ink mb-2.5">Contents</div>
            <ul class="toc-list list-none m-0 p-0 flex flex-col gap-1" id="article-toc">
              <li><a href="#s-tools" class="active block text-[0.84rem] text-muted py-1 px-2 border-l-2 border-transparent transition">Required Tools</a></li>
              <li><a href="#s-safety" class="block text-[0.84rem] text-muted py-1 px-2 border-l-2 border-transparent transition">Safety Precautions</a></li>
              <li><a href="#s-steps" class="block text-[0.84rem] text-muted py-1 px-2 border-l-2 border-transparent transition">Step-by-Step</a></li>
              <li><a href="#s-mistakes" class="block text-[0.84rem] text-muted py-1 px-2 border-l-2 border-transparent transition">Common Mistakes</a></li>
              <li><a href="#s-faq" class="block text-[0.84rem] text-muted py-1 px-2 border-l-2 border-transparent transition">FAQs</a></li>
              <li><a href="#s-sources" class="block text-[0.84rem] text-muted py-1 px-2 border-l-2 border-transparent transition">Sources</a></li>
            </ul>
          </aside>

          <div class="article-prose max-w-[740px] text-[1.02rem] text-ink-soft">
            <section id="s-tools" class="mb-8 scroll-mt-[125px]">
              <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink mb-3">Required Tools</h2>
              <ul>${a.tools.map((t) => `<li>${t}</li>`).join("")}</ul>
            </section>

            <section id="s-safety" class="mb-8 scroll-mt-[125px]">
              <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink mb-3">Safety Precautions</h2>
              <div class="bg-accent-soft border border-accent rounded-editorial px-5 py-4 my-4 text-ink">
                <strong>OEM Verification:</strong> ${a.safety}
              </div>
            </section>

            <section id="s-steps" class="mb-8 scroll-mt-[125px]">
              <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink mb-3">Step-by-Step Instructions</h2>
              <ol>${a.steps.map((s) => `<li class="mb-2.5">${s}</li>`).join("")}</ol>
            </section>

            <section id="s-mistakes" class="mb-8 scroll-mt-[125px]">
              <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink mb-3">Common Mistakes</h2>
              <ul>${a.mistakes.map((m) => `<li>${m}</li>`).join("")}</ul>
            </section>

            <section id="s-faq" class="mb-8 scroll-mt-[125px]">
              <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink mb-3">Frequently Asked Questions</h2>
              ${a.faqs
                .map(
                  (f, i) => `
                <div class="faq-item border border-hairline rounded-md bg-surface mb-2.5 ${i === 0 ? "open" : ""}">
                  <button class="faq-q w-full text-left px-4 py-3.5 bg-transparent border-0 font-semibold text-ink flex justify-between items-center gap-3" type="button">
                    <span>${f.q}</span>
                    <i data-lucide="chevron-down" class="faq-chevron w-[15px] h-[15px] shrink-0 transition-transform duration-200"></i>
                  </button>
                  <div class="faq-a px-4 pb-3.5 text-[0.9rem] text-muted">${f.a}</div>
                </div>
              `
                )
                .join("")}
            </section>

            <section id="s-sources" class="mb-8 scroll-mt-[125px]">
              <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink mb-3">Sources &amp; References</h2>
              <ul>${a.sources.map((s) => `<li>${s}</li>`).join("")}</ul>
            </section>
          </div>
        </div>

        <div class="flex items-baseline justify-between border-b-2 border-ink pb-2.5 mt-6 mb-7">
          <h2 class="font-serif text-[clamp(1.55rem,2.4vw,2.05rem)] font-semibold text-ink">More in ${a.silo === "motorcycle" ? "Motorcycle" : "Cycling"}</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${related.map(storyCard).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderPage() {
  const p = PAGES[state.page] || PAGES.about;
  return `
    <section class="py-12">
      <div class="max-w-[760px] mx-auto px-5">
        <nav class="flex items-center gap-1.5 flex-wrap text-[0.8rem] text-muted mb-3.5">
          <a href="#home" data-route="home" class="hover:text-ink transition-colors">Front Page</a>
          <span>/</span>
          <span class="text-ink">${p.title}</span>
        </nav>
        <h1 class="font-serif text-[clamp(2.1rem,3.8vw,3.15rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-ink mb-5">${p.title}</h1>
        <div>${p.body}</div>
      </div>
    </section>
  `;
}

function navigate(route, opts = {}) {
  state.route = route;
  if (opts.slug) state.slug = opts.slug;
  if (opts.page) state.page = opts.page;
  if (opts.motoCat) state.motoCat = opts.motoCat;
  if (opts.bikeCat) state.bikeCat = opts.bikeCat;
  if (opts.toolFilter) state.toolFilter = opts.toolFilter;

  const targetHash =
    route === "article"
      ? `#article/${state.slug}`
      : route === "page"
        ? `#page/${state.page}`
        : `#${route}`;
  if (window.location.hash !== targetHash) {
    history.replaceState(null, "", targetHash);
  }

  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("mobile-drawer").classList.remove("open");
}

function syncFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || hash === "home") {
    state.route = "home";
  } else if (hash === "motorcycle" || hash === "cycling" || hash === "tools") {
    state.route = hash;
  } else if (hash.startsWith("article/")) {
    state.route = "article";
    state.slug = hash.slice("article/".length);
  } else if (hash.startsWith("page/")) {
    state.route = "page";
    state.page = hash.slice("page/".length);
  } else {
    state.route = "home";
  }
}

function render() {
  let html = "";
  if (state.route === "home") html = renderHome();
  else if (state.route === "motorcycle") html = renderSilo("motorcycle");
  else if (state.route === "cycling") html = renderSilo("cycling");
  else if (state.route === "tools") html = renderTools();
  else if (state.route === "article") html = renderArticle();
  else if (state.route === "page") html = renderPage();

  appRoot.innerHTML = html;

  document.querySelectorAll(".nav-link").forEach((el) => {
    el.classList.toggle("active", el.dataset.route === state.route);
  });

  if (state.route === "article") {
    progressEl.classList.remove("hidden");
  } else {
    progressEl.classList.add("hidden");
    progressEl.style.width = "0%";
  }

  if (window.lucide) lucide.createIcons();

  // Bind dynamic view controls
  document.querySelectorAll("[data-hometool]").forEach((btn) => {
    btn.onclick = () => {
      state.homeToolTab = btn.dataset.hometool;
      render();
    };
  });

  document.querySelectorAll("[data-silocat]").forEach((btn) => {
    btn.onclick = () => {
      const [silo, cat] = btn.dataset.silocat.split(":");
      if (silo === "motorcycle") state.motoCat = cat;
      else state.bikeCat = cat;
      render();
    };
  });

  document.querySelectorAll("[data-tf]").forEach((btn) => {
    btn.onclick = () => {
      state.toolFilter = btn.dataset.tf;
      render();
    };
  });

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.onclick = () => btn.parentElement.classList.toggle("open");
  });

  const homeCl = document.getElementById("home-open-cl");
  if (homeCl) homeCl.onclick = openChecklist;

  const nl = document.getElementById("main-nl-form");
  if (nl) {
    nl.onsubmit = (e) => {
      e.preventDefault();
      const em = document.getElementById("main-nl-email").value.trim();
      const msg = document.getElementById("main-nl-msg");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        msg.className = "text-[0.82rem] font-medium text-[#C0392B]";
        msg.textContent = "Enter a valid email.";
      } else {
        msg.className = "text-[0.82rem] font-medium text-[#2E7D4F]";
        msg.textContent = `Demo confirmed for ${em}.`;
        nl.reset();
      }
    };
  }

  const cd = document.getElementById("contact-demo");
  if (cd) {
    cd.onsubmit = (e) => {
      e.preventDefault();
      const out = document.getElementById("c-out");
      out.className = "text-[0.82rem] font-medium text-[#2E7D4F]";
      out.textContent = "Demo message recorded locally.";
      cd.reset();
    };
  }

  document.querySelectorAll("#article-toc a").forEach((a) => {
    a.onclick = (e) => {
      e.preventDefault();
      document.querySelectorAll("#article-toc a").forEach((x) => x.classList.remove("active"));
      a.classList.add("active");
      const target = document.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    };
  });
}

// Global route click handler
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-route]");
  if (!link) return;
  e.preventDefault();
  navigate(link.dataset.route, {
    slug: link.dataset.slug,
    page: link.dataset.page,
    motoCat: link.dataset.route === "motorcycle" ? link.dataset.cat || "All" : undefined,
    bikeCat: link.dataset.route === "cycling" ? link.dataset.cat || "All" : undefined,
    toolFilter: link.dataset.toolfilter || undefined,
  });
});

// Theme Toggle with localStorage
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("ww-theme", theme);
  const icon = document.getElementById("theme-icon");
  if (icon) icon.setAttribute("data-lucide", theme === "dark" ? "sun" : "moon");
  if (window.lucide) lucide.createIcons();
}

const savedTheme = localStorage.getItem("ww-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

document.getElementById("theme-toggle-btn").onclick = () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
};

// Mobile Drawer
const mobileDrawer = document.getElementById("mobile-drawer");
document.getElementById("open-mobile-btn").onclick = () => mobileDrawer.classList.add("open");
document.getElementById("close-mobile-btn").onclick = () => mobileDrawer.classList.remove("open");
mobileDrawer.addEventListener("click", (e) => {
  if (e.target === mobileDrawer) mobileDrawer.classList.remove("open");
});

// Search Modal
const searchModal = document.getElementById("search-modal");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

function runSearch() {
  const q = searchInput.value.trim().toLowerCase();
  const hits = ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q)
  );
  if (!hits.length) {
    searchResults.innerHTML = `<p class="text-[0.86rem] text-muted py-2">No matching articles found.</p>`;
    return;
  }
  searchResults.innerHTML = hits
    .slice(0, 10)
    .map(
      (a) => `
      <a href="#article/${a.slug}" data-route="article" data-slug="${a.slug}" class="block p-3 border border-hairline rounded-md hover:bg-surface-alt transition-colors" onclick="document.getElementById('search-modal').classList.remove('open')">
        <strong class="font-serif text-[1rem] text-ink block">${a.title}</strong>
        <div class="text-[0.78rem] text-muted capitalize">${a.silo} · ${a.category}</div>
      </a>
    `
    )
    .join("");
}

document.getElementById("open-search-btn").onclick = () => {
  searchModal.classList.add("open");
  runSearch();
  searchInput.focus();
};
document.getElementById("close-search-btn").onclick = () => searchModal.classList.remove("open");
searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) searchModal.classList.remove("open");
});
searchInput.oninput = runSearch;

// Checklist Modal
const checklistModal = document.getElementById("checklist-modal");
let clTab = "moto";

function renderChecklist() {
  document.getElementById("checklist-items").innerHTML = CHECKLIST_ITEMS[clTab]
    .map(
      (item) => `
      <label class="flex items-center gap-2.5 p-2.5 border border-hairline rounded-md cursor-pointer hover:bg-surface-alt transition-colors text-[0.92rem] text-ink">
        <input type="checkbox" class="accent-accent w-4 h-4 rounded" />
        <span>${item}</span>
      </label>
    `
    )
    .join("");
}

function openChecklist(e) {
  if (e) e.preventDefault();
  checklistModal.classList.add("open");
  renderChecklist();
}

document.getElementById("open-checklist-top").onclick = openChecklist;
document.getElementById("mobile-cl-btn").onclick = () => {
  mobileDrawer.classList.remove("open");
  openChecklist();
};
document.getElementById("close-checklist-btn").onclick = () => checklistModal.classList.remove("open");
checklistModal.addEventListener("click", (e) => {
  if (e.target === checklistModal) checklistModal.classList.remove("open");
});

document.querySelectorAll("[data-cl-tab]").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll("[data-cl-tab]").forEach((x) => x.classList.remove("active"));
    btn.classList.add("active");
    clTab = btn.dataset.clTab;
    renderChecklist();
  };
});

document.getElementById("cl-open-full").onclick = () => {
  checklistModal.classList.remove("open");
  navigate("article", {
    slug: clTab === "moto" ? "motorcycle-maintenance-checklist" : "bicycle-maintenance-checklist-beginners",
  });
};

// Close modals/drawer with Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchModal.classList.remove("open");
    checklistModal.classList.remove("open");
    mobileDrawer.classList.remove("open");
  }
});

// Footer Newsletter Form
document.getElementById("footer-nl-form").onsubmit = (e) => {
  e.preventDefault();
  const em = document.getElementById("footer-nl-email").value.trim();
  const msg = document.getElementById("footer-nl-msg");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    msg.className = "text-[0.82rem] font-medium text-[#F08080]";
    msg.textContent = "Invalid email.";
  } else {
    msg.className = "text-[0.82rem] font-medium text-[#6EE7B7]";
    msg.textContent = "Subscribed (demo).";
    e.target.reset();
  }
};

// Back to Top & Reading Progress
const btt = document.getElementById("back-to-top");
btt.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

window.addEventListener("scroll", () => {
  btt.classList.toggle("show", window.scrollY > 400);
  if (state.route === "article") {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = `${h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0}%`;
  }
});

window.addEventListener("hashchange", () => {
  syncFromHash();
  render();
});

// Initial Boot
syncFromHash();
applyTheme(document.documentElement.getAttribute("data-theme") || "light");
render();
