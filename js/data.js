/* ==========================================================================
   IR Uniform Center — Catalog, Navigation, Hero Slides & Storefront Content
   ========================================================================== */

window.IRData = (() => {
  const P = window.IRPlaceholders;

  const navigation = [
    { label: "New Arrivals", collection: "new-arrivals" },
    { label: "Clearance Sale", collection: "sale", isSale: true },
    {
      label: "School Uniforms",
      collection: "school-uniforms",
      mega: [
        {
          title: "Boys Uniforms",
          links: [
            { label: "Full Sleeves Shirts", collection: "school-uniforms" },
            { label: "Half Sleeves Shirts", collection: "school-uniforms" },
            { label: "Formal Trousers & Shorts", collection: "school-uniforms" },
            { label: "Summer Sports T-Shirts", collection: "sports-kits" }
          ]
        },
        {
          title: "Girls Uniforms",
          links: [
            { label: "School Tunics & Pinafores", collection: "school-uniforms" },
            { label: "Shalwar Kameez Sets", collection: "school-uniforms" },
            { label: "Sashes & Dupattas", collection: "accessories" },
            { label: "House PE Kits", collection: "sports-kits" }
          ]
        },
        {
          title: "By Institution",
          links: [
            { label: "Beaconhouse Style Sets", collection: "school-uniforms" },
            { label: "Bloomfield Hall Style", collection: "school-uniforms" },
            { label: "KIPS & City School Style", collection: "school-uniforms" },
            { label: "Custom School Orders", collection: "corporate-wear" }
          ]
        }
      ]
    },
    {
      label: "Medical Scrubs",
      collection: "medical-scrubs",
      mega: [
        {
          title: "Scrub Suits",
          links: [
            { label: "Unisex Premium Scrubs", collection: "medical-scrubs" },
            { label: "V-Neck Stretch Scrubs", collection: "medical-scrubs" },
            { label: "OT Surgical Scrubs", collection: "medical-scrubs" },
            { label: "Dental & Clinic Sets", collection: "medical-scrubs" }
          ]
        },
        {
          title: "Lab Coats",
          links: [
            { label: "Wrinkle-Free Male Lab Coat", collection: "medical-scrubs" },
            { label: "Female Back-Belt Lab Coat", collection: "medical-scrubs" },
            { label: "MBBS / BDS Student Coats", collection: "medical-scrubs" },
            { label: "Consultation Short Coats", collection: "medical-scrubs" }
          ]
        },
        {
          title: "Hospital Accessories",
          links: [
            { label: "Scrub Caps & Headwear", collection: "accessories" },
            { label: "Name Badge Embroidery", collection: "corporate-wear" },
            { label: "Bulk Hospital Supply", collection: "medical-scrubs" }
          ]
        }
      ]
    },
    { label: "Winter Wear", collection: "winter-wear" },
    { label: "Sports & PE Kits", collection: "sports-kits" },
    { label: "Corporate Wear", collection: "corporate-wear" },
    { label: "School Bags", collection: "school-bags" },
    { label: "Accessories", collection: "accessories" }
  ];

  const heroSlides = [
    {
      eyebrow: "Back To School 2026 Collection",
      title: "Precision-Tailored School Uniforms",
      subtitle: "Breathable wash-and-wear fabrics engineered for daily comfort, neat drape, and lasting durability.",
      btn1: { label: "School Uniforms", collection: "school-uniforms" },
      btn2: { label: "School Bags", collection: "school-bags" },
      img: P.heroBanner({ bg1: "#0e1a54", bg2: "#1d358c", accent: "#fbde00", tag: "SCHOOL UNIFORMS", label: "HERO SLIDE 01" })
    },
    {
      eyebrow: "IR MedWear Professional Series",
      title: "Wrinkle-Free Medical Scrubs & Lab Coats",
      subtitle: "4-way comfort fit scrubs and crisp clinical lab coats trusted by doctors, nurses, and medical students.",
      btn1: { label: "Medical Scrubs", collection: "medical-scrubs" },
      btn2: { label: "Lab Coats", collection: "medical-scrubs" },
      img: P.heroBanner({ bg1: "#0a2e38", bg2: "#135d6e", accent: "#7ef9ff", tag: "MEDICAL APPAREL", label: "HERO SLIDE 02" })
    },
    {
      eyebrow: "Winter Season Essentials",
      title: "School Blazers, Sweaters & Tracksuits",
      subtitle: "Warm navy wool-blend blazers, V-neck knitted pullovers, and fleece house tracksuits in all sizes.",
      btn1: { label: "Winter Wear", collection: "winter-wear" },
      btn2: { label: "Sports & PE Kits", collection: "sports-kits" },
      img: P.heroBanner({ bg1: "#1a1f36", bg2: "#3b234a", accent: "#fbde00", tag: "WINTER COLLECTION", label: "HERO SLIDE 03" })
    },
    {
      eyebrow: "Institutional & Bulk Supply",
      title: "Corporate, Hospitality & Security Uniforms",
      subtitle: "Custom logo embroidery, nationwide school contracts, and fast bulk dispatch from IR Uniform Center.",
      btn1: { label: "Corporate Wear", collection: "corporate-wear" },
      btn2: { label: "Accessories", collection: "accessories" },
      img: P.heroBanner({ bg1: "#142038", bg2: "#283e63", accent: "#f59e0b", tag: "CORPORATE WEAR", label: "HERO SLIDE 04" })
    }
  ];

  const products = [
    // --- SCHOOL UNIFORMS ---
    {
      id: "ir-su-01",
      sku: "IR-SU-101",
      title: "IR Classic Boys Full Sleeves School Shirt (All Sizes)",
      category: "School Uniforms",
      collections: ["best-sellers", "school-uniforms", "new-arrivals"],
      price: 1250,
      compareAt: 1550,
      badge: "SALE",
      hasOptions: true,
      sizes: ["24", "26", "28", "30", "32", "34", "36"],
      colors: [{ name: "Crisp White", hex: "#f8fafc" }, { name: "Sky Blue", hex: "#b8d9f8" }],
      desc: "Breathable combed cotton-poly blend shirt with reinforced collar fusing, double-stitched seams, and chest pocket.",
      img: P.productImage({ type: "shirt", tint: "#eef4fb", label: "Boys Uniform Shirt", code: "IR-SU-101" })
    },
    {
      id: "ir-su-02",
      sku: "IR-SU-102",
      title: "IR Girls School Kameez & Shalwar Complete Set",
      category: "School Uniforms",
      collections: ["best-sellers", "school-uniforms"],
      price: 2190,
      compareAt: 2650,
      badge: "SALE",
      hasOptions: true,
      sizes: ["26", "28", "30", "32", "34", "36", "38"],
      colors: [{ name: "White", hex: "#ffffff" }, { name: "Sky Blue", hex: "#cde3fa" }],
      desc: "Tailored modest school uniform kameez paired with comfortable matching shalwar in non-transparent wash-and-wear fabric.",
      img: P.productImage({ type: "shirt", tint: "#d9e9fb", label: "Girls Uniform Set", code: "IR-SU-102" })
    },
    {
      id: "ir-su-03",
      sku: "IR-SU-103",
      title: "IR Premium Charcoal Grey Formal School Trousers",
      category: "School Uniforms",
      collections: ["school-uniforms", "sale"],
      price: 1480,
      compareAt: 1850,
      badge: "SALE",
      hasOptions: true,
      sizes: ["22", "24", "26", "28", "30", "32", "34"],
      colors: [{ name: "Charcoal Grey", hex: "#4b5563" }, { name: "Navy Blue", hex: "#1e3a5f" }, { name: "Khaki", hex: "#bfa57a" }],
      desc: "Durable suiting twill trousers with adjustable inner waist elastic, deep pockets, and crease-resistant finish.",
      img: P.productImage({ type: "trouser", tint: "#6b7280", label: "Formal Trousers", code: "IR-SU-103" })
    },
    {
      id: "ir-su-04",
      sku: "IR-SU-104",
      title: "IR Montessori & Primary Girls Pleated Pinafore Tunic",
      category: "School Uniforms",
      collections: ["school-uniforms", "new-arrivals"],
      price: 1650,
      compareAt: null,
      badge: "NEW",
      hasOptions: true,
      sizes: ["20", "22", "24", "26", "28"],
      colors: [{ name: "Navy Blue", hex: "#1b2e5e" }, { name: "Forest Green", hex: "#1e513b" }, { name: "Maroon", hex: "#7a1f31" }],
      desc: "Sharp knife-pleated pinafore tunic with concealed side zipper and fade-resistant dyed twill fabric.",
      img: P.productImage({ type: "blazer", tint: "#233c78", label: "School Pinafore", code: "IR-SU-104" })
    },

    // --- MEDICAL SCRUBS & LAB COATS ---
    {
      id: "ir-ms-01",
      sku: "IR-MS-201",
      title: "IR MedWear Premium Unisex Scrub Suit (Top & Trouser)",
      category: "Medical Scrubs",
      collections: ["best-sellers", "medical-scrubs", "new-arrivals"],
      price: 2850,
      compareAt: 3450,
      badge: "SALE",
      hasOptions: true,
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colors: [{ name: "Surgical Teal", hex: "#0f766e" }, { name: "Royal Navy", hex: "#1e3a8a" }, { name: "Burgundy", hex: "#7f1d1d" }, { name: "Black", hex: "#18181b" }],
      desc: "Soft breathable poly-viscose hospital scrub suit with 5 functional pockets, V-neck top, and drawstring elastic trouser.",
      img: P.productImage({ type: "scrub", tint: "#147a74", label: "Unisex Scrub Suit", code: "IR-MS-201" })
    },
    {
      id: "ir-ms-02",
      sku: "IR-MS-202",
      title: "Premium Wrinkle-Free Female Back-Belt Clinical Lab Coat",
      category: "Medical Scrubs",
      collections: ["best-sellers", "medical-scrubs", "sale"],
      price: 1690,
      compareAt: 2150,
      badge: "SALE",
      hasOptions: true,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [{ name: "Optical White", hex: "#ffffff" }],
      desc: "Tailored female silhouette with buttoned back belt, notched lapel collar, two deep lower pockets, and chest pen slot.",
      img: P.productImage({ type: "labcoat", tint: "#ffffff", label: "Female Lab Coat", code: "IR-MS-202" })
    },
    {
      id: "ir-ms-03",
      sku: "IR-MS-203",
      title: "IR Doctor & MBBS Male Long Consultation Lab Coat",
      category: "Medical Scrubs",
      collections: ["medical-scrubs"],
      price: 1750,
      compareAt: 2100,
      badge: "SALE",
      hasOptions: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: [{ name: "Optical White", hex: "#ffffff" }],
      desc: "Crisp medium-weight cotton-rich lab coat built for long hospital shifts and university laboratory sessions.",
      img: P.productImage({ type: "labcoat", tint: "#f3f6fb", label: "Male Lab Coat", code: "IR-MS-203" })
    },
    {
      id: "ir-ms-04",
      sku: "IR-MS-204",
      title: "IR FlexFit 4-Way Stretch Jogger Medical Scrub Set",
      category: "Medical Scrubs",
      collections: ["medical-scrubs", "new-arrivals"],
      price: 3490,
      compareAt: 4100,
      badge: "NEW",
      hasOptions: true,
      sizes: ["S", "M", "L", "XL"],
      colors: [{ name: "Slate Blue", hex: "#334155" }, { name: "Ceil Blue", hex: "#60a5fa" }, { name: "Sage Green", hex: "#4d7c6f" }],
      desc: "Modern athletic-cut medical scrub featuring moisture-wicking stretch fabric and cuffed jogger utility pants.",
      img: P.productImage({ type: "scrub", tint: "#3b5998", label: "Stretch Scrub Set", code: "IR-MS-204" })
    },

    // --- WINTER UNIFORMS & BLAZERS ---
    {
      id: "ir-ww-01",
      sku: "IR-WW-301",
      title: "IR Royal Navy Tailored School Blazer with Brass Buttons",
      category: "Winter Wear",
      collections: ["best-sellers", "winter-wear"],
      price: 3850,
      compareAt: 4600,
      badge: "SALE",
      hasOptions: true,
      sizes: ["26", "28", "30", "32", "34", "36", "38", "40"],
      colors: [{ name: "Royal Navy", hex: "#0e1a54" }, { name: "Bottle Green", hex: "#14452f" }, { name: "Maroon", hex: "#6b1829" }],
      desc: "Structured wool-blend school blazer with smooth satin inner lining, brass buttons, and reinforced chest badge pocket.",
      img: P.productImage({ type: "blazer", tint: "#162666", label: "School Blazer", code: "IR-WW-301" })
    },
    {
      id: "ir-ww-02",
      sku: "IR-WW-302",
      title: "IR Fine-Knit V-Neck Sleeveless School Sweater Vest",
      category: "Winter Wear",
      collections: ["winter-wear", "sale"],
      price: 1450,
      compareAt: 1800,
      badge: "SALE",
      hasOptions: true,
      sizes: ["24", "26", "28", "30", "32", "34", "36"],
      colors: [{ name: "Navy", hex: "#172554" }, { name: "Grey", hex: "#64748b" }, { name: "Maroon", hex: "#7c1d2f" }],
      desc: "Anti-pilling soft acrylic-wool knit pullover with ribbed V-neck trim and snug waist hem.",
      img: P.productImage({ type: "shirt", tint: "#1e3a6e", label: "V-Neck Sweater", code: "IR-WW-302" })
    },
    {
      id: "ir-ww-03",
      sku: "IR-WW-303",
      title: "IR Full-Sleeves Zippered Fleece Winter School Jacket",
      category: "Winter Wear",
      collections: ["winter-wear", "new-arrivals"],
      price: 2650,
      compareAt: 3100,
      badge: "NEW",
      hasOptions: true,
      sizes: ["S", "M", "L", "XL"],
      colors: [{ name: "Deep Navy", hex: "#0f1e4d" }, { name: "Charcoal", hex: "#374151" }],
      desc: "Cozy brushed-fleece winter uniform jacket with wind-blocking high collar and zippered side pockets.",
      img: P.productImage({ type: "blazer", tint: "#334155", label: "Winter Jacket", code: "IR-WW-303" })
    },
    {
      id: "ir-ww-04",
      sku: "IR-WW-304",
      title: "IR Button-Down Classic Girls Winter Cardigan",
      category: "Winter Wear",
      collections: ["winter-wear"],
      price: 1890,
      compareAt: null,
      badge: "",
      hasOptions: true,
      sizes: ["26", "28", "30", "32", "34", "36"],
      colors: [{ name: "Navy Blue", hex: "#172554" }, { name: "Maroon", hex: "#7f1d1d" }],
      desc: "Soft knitted front-open cardigan crafted for warmth without bulk over school shirts and tunics.",
      img: P.productImage({ type: "blazer", tint: "#7a1f31", label: "Winter Cardigan", code: "IR-WW-304" })
    },

    // --- SPORTS & PE KITS ---
    {
      id: "ir-sp-01",
      sku: "IR-SP-401",
      title: "IR Summer House Sports Polo T-Shirt (All Sizes)",
      category: "Sports & PE Kits",
      collections: ["best-sellers", "sports-kits", "sale"],
      price: 980,
      compareAt: 1250,
      badge: "SALE",
      hasOptions: true,
      sizes: ["24", "26", "28", "30", "32", "34", "36"],
      colors: [{ name: "House Red", hex: "#dc2626" }, { name: "House Blue", hex: "#2563eb" }, { name: "House Green", hex: "#16a34a" }, { name: "House Yellow", hex: "#eab308" }],
      desc: "Breathable honeycomb pique knit polo shirt for school sports days and weekly PE classes.",
      img: P.productImage({ type: "sports", tint: "#2563eb", label: "House Sports Polo", code: "IR-SP-401" })
    },
    {
      id: "ir-sp-02",
      sku: "IR-SP-402",
      title: "IR Interlock Full Tracksuit Set (Jacket & Lower)",
      category: "Sports & PE Kits",
      collections: ["sports-kits", "new-arrivals"],
      price: 2950,
      compareAt: 3500,
      badge: "NEW",
      hasOptions: true,
      sizes: ["26", "28", "30", "32", "34", "36", "38"],
      colors: [{ name: "Navy / White", hex: "#1e3a8a" }, { name: "Black / Gold", hex: "#1f2937" }],
      desc: "Two-piece athletic tracksuit with contrast side piping, breathable mesh lining, and elastic cuffed trousers.",
      img: P.productImage({ type: "sports", tint: "#1e3a8a", label: "PE Tracksuit Set", code: "IR-SP-402" })
    },
    {
      id: "ir-sp-03",
      sku: "IR-SP-403",
      title: "IR Active Dry-Fit School Jogger Lower Trousers",
      category: "Sports & PE Kits",
      collections: ["sports-kits"],
      price: 1150,
      compareAt: 1400,
      badge: "SALE",
      hasOptions: true,
      sizes: ["24", "26", "28", "30", "32", "34"],
      colors: [{ name: "Navy", hex: "#172554" }, { name: "Black", hex: "#18181b" }],
      desc: "Lightweight stretch PE trousers with zippered pockets and quick-dry performance weave.",
      img: P.productImage({ type: "trouser", tint: "#1e293b", label: "PE Jogger Pants", code: "IR-SP-403" })
    },
    {
      id: "ir-sp-04",
      sku: "IR-SP-404",
      title: "IR Athletic School Sports Shorts (Twin Pack)",
      category: "Sports & PE Kits",
      collections: ["sports-kits"],
      price: 1090,
      compareAt: null,
      badge: "",
      hasOptions: true,
      sizes: ["22", "24", "26", "28", "30"],
      colors: [{ name: "Navy", hex: "#1e3a8a" }, { name: "White", hex: "#f1f5f9" }],
      desc: "Value pack of two comfortable cotton-poly sports shorts with internal drawstring waist.",
      img: P.productImage({ type: "trouser", tint: "#3b82f6", label: "Sports Shorts", code: "IR-SP-404" })
    },

    // --- CORPORATE & HOSPITALITY WEAR ---
    {
      id: "ir-cw-01",
      sku: "IR-CW-501",
      title: "IR Executive Corporate Oxford Dress Shirt (Custom Logo Ready)",
      category: "Corporate Wear",
      collections: ["corporate-wear", "new-arrivals"],
      price: 2250,
      compareAt: 2700,
      badge: "SALE",
      hasOptions: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: [{ name: "Ice Blue", hex: "#dbeafe" }, { name: "White", hex: "#ffffff" }, { name: "Charcoal", hex: "#475569" }],
      desc: "Smart corporate office shirt in easy-iron Oxford cotton — ideal for banks, staff teams, and reception wear.",
      img: P.productImage({ type: "corporate", tint: "#dbeafe", label: "Corporate Shirt", code: "IR-CW-501" })
    },
    {
      id: "ir-cw-02",
      sku: "IR-CW-502",
      title: "IR Chef Double-Breasted Hospitality Coat",
      category: "Corporate Wear",
      collections: ["corporate-wear"],
      price: 2450,
      compareAt: 2950,
      badge: "SALE",
      hasOptions: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: [{ name: "Classic White", hex: "#ffffff" }, { name: "Jet Black", hex: "#1f2937" }],
      desc: "Heat-resistant breathable poly-cotton chef jacket with mandarin collar, thermometer sleeve pocket, and stud buttons.",
      img: P.productImage({ type: "labcoat", tint: "#f8fafc", label: "Chef Coat", code: "IR-CW-502" })
    },
    {
      id: "ir-cw-03",
      sku: "IR-CW-503",
      title: "IR Industrial High-Visibility Safety Workwear Coverall",
      category: "Corporate Wear",
      collections: ["corporate-wear", "sale"],
      price: 3600,
      compareAt: 4200,
      badge: "SALE",
      hasOptions: true,
      sizes: ["M", "L", "XL", "XXL"],
      colors: [{ name: "Royal Blue", hex: "#1d4ed8" }, { name: "Navy", hex: "#0f172a" }, { name: "Khaki", hex: "#a88f64" }],
      desc: "Heavy-duty 260 GSM drill cotton coverall with reflective safety tapes and reinforced utility pockets.",
      img: P.productImage({ type: "scrub", tint: "#1d4ed8", label: "Safety Coverall", code: "IR-CW-503" })
    },
    {
      id: "ir-cw-04",
      sku: "IR-CW-504",
      title: "IR Security Guard Complete Uniform Set (Shirt & Trouser)",
      category: "Corporate Wear",
      collections: ["corporate-wear"],
      price: 2790,
      compareAt: null,
      badge: "",
      hasOptions: true,
      sizes: ["M", "L", "XL", "XXL"],
      colors: [{ name: "Black", hex: "#18181b" }, { name: "Steel Blue", hex: "#334155" }],
      desc: "Epaulette shoulder tabs, twin pleated chest pockets, and heavy-duty formal trousers for professional security staff.",
      img: P.productImage({ type: "corporate", tint: "#334155", label: "Security Uniform", code: "IR-CW-504" })
    },

    // --- SCHOOL BAGS ---
    {
      id: "ir-sb-01",
      sku: "IR-SB-601",
      title: "IR ErgoBack Waterproof School Backpack — Royal Navy",
      category: "School Bags",
      collections: ["best-sellers", "school-bags"],
      price: 3450,
      compareAt: 4200,
      badge: "SALE",
      hasOptions: false,
      sizes: ["Standard 18\""],
      colors: [{ name: "Royal Navy", hex: "#1e3a8a" }, { name: "Black", hex: "#18181b" }],
      desc: "Ergonomic padded back panel, 3 spacious compartments holding up to 18 books, laptop sleeve, and dual bottle pockets.",
      img: P.productImage({ type: "bag", tint: "#1e3a8a", label: "School Backpack", code: "IR-SB-601" })
    },
    {
      id: "ir-sb-02",
      sku: "IR-SB-602",
      title: "Junior 3-in-1 Kids Trolley School Bag Set (Bag, Lunch Bag & Pouch)",
      category: "School Bags",
      collections: ["school-bags", "new-arrivals"],
      price: 5490,
      compareAt: 6400,
      badge: "NEW",
      hasOptions: false,
      sizes: ["Junior 16\""],
      colors: [{ name: "Ocean Blue", hex: "#0284c7" }, { name: "Berry Pink", hex: "#db2777" }],
      desc: "Smooth-gliding telescopic trolley backpack bundled with an insulated lunch bag and zippered stationery pouch.",
      img: P.productImage({ type: "bag", tint: "#0284c7", label: "3-in-1 Trolley Set", code: "IR-SB-602" })
    },
    {
      id: "ir-sb-03",
      sku: "IR-SB-603",
      title: "IR College & O/A Level Heavy-Duty Book Backpack",
      category: "School Bags",
      collections: ["school-bags", "sale"],
      price: 3890,
      compareAt: 4650,
      badge: "SALE",
      hasOptions: false,
      sizes: ["Large 19\""],
      colors: [{ name: "Charcoal", hex: "#374151" }],
      desc: "Reinforced stitching, water-repellent Oxford nylon, and wide weight-distributing shoulder straps.",
      img: P.productImage({ type: "bag", tint: "#4b5563", label: "College Backpack", code: "IR-SB-603" })
    },
    {
      id: "ir-sb-04",
      sku: "IR-SB-604",
      title: "IR Compact Montessori Nursery Preschool Bag",
      category: "School Bags",
      collections: ["school-bags"],
      price: 1850,
      compareAt: 2200,
      badge: "SALE",
      hasOptions: false,
      sizes: ["Mini 13\""],
      colors: [{ name: "Teal", hex: "#0d9488" }, { name: "Mustard", hex: "#ca8a04" }],
      desc: "Ultra-lightweight nursery backpack sized comfortably for ages 3–6 with easy-pull chunky zippers.",
      img: P.productImage({ type: "bag", tint: "#0d9488", label: "Preschool Bag", code: "IR-SB-604" })
    },

    // --- TIES, BELTS, SOCKS & ACCESSORIES ---
    {
      id: "ir-ac-01",
      sku: "IR-AC-701",
      title: "IR Woven Striped School Necktie (Regular & Clip-On)",
      category: "Accessories",
      collections: ["best-sellers", "accessories"],
      price: 450,
      compareAt: 600,
      badge: "SALE",
      hasOptions: true,
      sizes: ["Junior Elastic", "Regular 52\"", "Senior 56\""],
      colors: [{ name: "Navy / Gold", hex: "#0e1a54" }, { name: "Maroon / White", hex: "#7f1d1d" }, { name: "Green / Gold", hex: "#14532d" }],
      desc: "High-density jacquard woven uniform tie resistant to fraying and creasing.",
      img: P.productImage({ type: "tie", tint: "#0e1a54", label: "School Necktie", code: "IR-AC-701" })
    },
    {
      id: "ir-ac-02",
      sku: "IR-AC-702",
      title: "IR Combed Cotton School Socks (Pack of 3 Pairs)",
      category: "Accessories",
      collections: ["accessories", "sale"],
      price: 680,
      compareAt: 850,
      badge: "SALE",
      hasOptions: true,
      sizes: ["Age 4–7", "Age 8–12", "Senior"],
      colors: [{ name: "White", hex: "#ffffff" }, { name: "Navy", hex: "#172554" }, { name: "Grey", hex: "#64748b" }],
      desc: "Soft cushioned-sole cotton socks with stay-up elastic cuff and breathable knit mesh.",
      img: P.productImage({ type: "tie", tint: "#64748b", label: "3-Pack Socks", code: "IR-AC-702" })
    },
    {
      id: "ir-ac-03",
      sku: "IR-AC-703",
      title: "IR Adjustable Formal School Uniform Belt with Brass Buckle",
      category: "Accessories",
      collections: ["accessories"],
      price: 550,
      compareAt: null,
      badge: "",
      hasOptions: true,
      sizes: ["Small", "Medium", "Large"],
      colors: [{ name: "Black", hex: "#18181b" }, { name: "Navy Webbing", hex: "#1e3a8a" }],
      desc: "Sturdy school uniform waist belt featuring quick-slide buckle and cut-to-fit length.",
      img: P.productImage({ type: "tie", tint: "#18181b", label: "Uniform Belt", code: "IR-AC-703" })
    },
    {
      id: "ir-ac-04",
      sku: "IR-AC-704",
      title: "Custom Embroidered School Crest & Name Badge Set",
      category: "Accessories",
      collections: ["accessories", "new-arrivals"],
      price: 350,
      compareAt: 450,
      badge: "NEW",
      hasOptions: false,
      sizes: ["Standard Crest"],
      colors: [{ name: "Custom Colors", hex: "#0e1a54" }],
      desc: "High-precision computerized embroidery badges ready to stitch onto blazers, shirts, and lab coats.",
      img: P.productImage({ type: "tie", tint: "#7c2d12", label: "Embroidered Crest", code: "IR-AC-704" })
    }
  ];

  const homepageCollections = [
    { id: "best-sellers", title: "Best Sellers", limit: 8 },
    { id: "school-uniforms", title: "School Uniforms", limit: 4 },
    { id: "medical-scrubs", title: "Medical Scrubs & Lab Coats", limit: 4 },
    { id: "winter-wear", title: "Winter Uniforms & Blazers", limit: 4 },
    { id: "sports-kits", title: "Sports & PE Kits", limit: 4 },
    { id: "corporate-wear", title: "Corporate & Hospitality Wear", limit: 4 },
    { id: "school-bags", title: "School Bags & Trolley Sets", limit: 4 },
    { id: "accessories", title: "Ties, Belts, Socks & Badges", limit: 4 }
  ];

  const brands = [
    { name: "IR PREMIUM", color: "#0e1a54" },
    { name: "IR MEDWEAR", color: "#0f766e" },
    { name: "COTTON CRAFT", color: "#1d4ed8" },
    { name: "SCHOLAR FIT", color: "#7f1d1d" },
    { name: "PRO STITCH", color: "#1e293b" },
    { name: "ERGOBACK", color: "#b45309" },
    { name: "APEX TWILL", color: "#14532d" },
    { name: "ROYAL KNITS", color: "#4c1d95" }
  ];

  const testimonials = [
    {
      title: "Highly Recommended",
      text: "Ordered complete school uniform sets for both of my kids. The stitching is neat, fabric stays crisp after washing, and sizing was spot on.",
      author: "Ayesha K."
    },
    {
      title: "Best Medical Scrubs",
      text: "The IR MedWear scrub suit and wrinkle-free lab coat are super comfortable for 12-hour hospital duties. Easily the best quality I have tried.",
      author: "Dr. Bilal Rehman"
    },
    {
      title: "Fast Nationwide Delivery",
      text: "We placed a bulk order of 120 house sports shirts for our school annual day. Delivered on time with crisp custom crest embroidery.",
      author: "Sadia Mahmood"
    },
    {
      title: "Great Customer Support",
      text: "Their WhatsApp team helped me pick exact blazer and trouser measurements before shipping. Zero hassle and great fabric weight.",
      author: "Usman Tariq"
    },
    {
      title: "Durable School Bags",
      text: "Bought the ErgoBack backpack and winter sweaters last term—still look brand new. Truly a one-stop uniform center.",
      author: "Hina Farooq"
    }
  ];

  const shopShowcase = [
    {
      title: "Flagship Uniform Showroom",
      subtitle: "Try-on counters & complete school size racks",
      img: P.heroBanner({ bg1: "#162447", bg2: "#1f4068", accent: "#fbde00", tag: "SHOWROOM", label: "DUMMY SHOP PHOTO 1" })
    },
    {
      title: "In-House Tailoring & Embroidery",
      subtitle: "Custom school crests, doctor names & alterations",
      img: P.heroBanner({ bg1: "#1f2937", bg2: "#374151", accent: "#60a5fa", tag: "WORKSHOP", label: "DUMMY SHOP PHOTO 2" })
    },
    {
      title: "Institutional Bulk Fulfillment",
      subtitle: "Dedicated supply for schools, hospitals & offices",
      img: P.heroBanner({ bg1: "#0e1a54", bg2: "#263c94", accent: "#34d399", tag: "BULK SUPPLY", label: "DUMMY SHOP PHOTO 3" })
    }
  ];

  const instagramPosts = [
    { title: "Back To School", subtitle: "Fresh 2026 Uniforms", bg: "#eef2ff", accent: "#0e1a54" },
    { title: "IR MedWear", subtitle: "Wrinkle-Free Scrubs", bg: "#ecfdf5", accent: "#0f766e" },
    { title: "Winter Blazers", subtitle: "Wool-Blend Tailoring", bg: "#fef2f2", accent: "#7f1d1d" },
    { title: "House PE Kits", subtitle: "4 House Colors", bg: "#eff6ff", accent: "#1d4ed8" },
    { title: "Custom Crests", subtitle: "HD Embroidery", bg: "#fffbeb", accent: "#b45309" },
    { title: "School Bags", subtitle: "Ergonomic Support", bg: "#f5f3ff", accent: "#5b21b6" }
  ];

  return {
    navigation,
    heroSlides,
    products,
    homepageCollections,
    brands,
    testimonials,
    shopShowcase,
    instagramPosts
  };
})();
