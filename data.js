// ==============================
// MENU DATA
// ==============================
const menuData = {
  espresso: [
    {
      name: "Classic Espresso",
      desc: "Rich, bold single shot pulled from our signature Ethiopian blend.",
      price: 3.50,
      img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
      badge: "Best Seller"
    },
    {
      name: "Flat White",
      desc: "Double ristretto with velvety micro-foamed whole milk.",
      price: 5.00,
      img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=80",
      badge: null
    },
    {
      name: "Oat Latte",
      desc: "Smooth espresso with creamy oat milk and a touch of vanilla.",
      price: 5.75,
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80",
      badge: "Popular"
    },
    {
      name: "Cappuccino",
      desc: "Equal parts espresso, steamed milk, and dense foam. A timeless classic.",
      price: 4.75,
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
      badge: null
    }
  ],
  cold: [
    {
      name: "Cold Brew",
      desc: "12-hour slow-steeped concentrate over ice. Bold, smooth, and refreshing.",
      price: 5.50,
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
      badge: "Staff Pick"
    },
    {
      name: "Iced Caramel Macchiato",
      desc: "Layers of vanilla, oat milk, espresso, and house-made caramel drizzle.",
      price: 6.25,
      img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&q=80",
      badge: null
    },
    {
      name: "Nitro Cold Brew",
      desc: "Nitrogen-infused cold brew with a creamy cascading pour and velvety texture.",
      price: 6.50,
      img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80",
      badge: "New"
    },
    {
      name: "Matcha Latte",
      desc: "Ceremonial-grade matcha whisked with steamed oat milk and honey.",
      price: 5.75,
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&q=80",
      badge: null
    }
  ],
  food: [
    {
      name: "Avocado Toast",
      desc: "Sourdough with smashed avocado, cherry tomatoes, and everything bagel seasoning.",
      price: 9.50,
      img: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&q=80",
      badge: null
    },
    {
      name: "Almond Croissant",
      desc: "Flaky, buttery croissant filled with frangipane and topped with slivered almonds.",
      price: 4.75,
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80",
      badge: "Fresh Daily"
    },
    {
      name: "Banana Bread",
      desc: "Moist, dense banana bread with walnuts and a brown sugar crust.",
      price: 3.75,
      img: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=400&q=80",
      badge: null
    },
    {
      name: "Grain Bowl",
      desc: "Quinoa, roasted vegetables, chickpeas, tahini dressing, and fresh herbs.",
      price: 12.50,
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
      badge: "Vegan"
    }
  ],
  seasonal: [
    {
      name: "Pumpkin Spice Latte",
      desc: "Espresso with pumpkin spice blend, steamed milk, and whipped cream.",
      price: 6.50,
      img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&q=80",
      badge: "Seasonal"
    },
    {
      name: "Lavender Honey Latte",
      desc: "Espresso with house lavender syrup, honey, and steamed oat milk.",
      price: 6.25,
      img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&q=80",
      badge: "Limited"
    },
    {
      name: "Spiced Chai",
      desc: "Masala chai spice blend with steamed milk and a cinnamon dust finish.",
      price: 5.50,
      img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80",
      badge: "Seasonal"
    },
    {
      name: "Rose Cold Brew",
      desc: "Cold brew with rose water, cardamom syrup, and a splash of cream.",
      price: 6.75,
      img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
      badge: "New"
    }
  ]
};

// ==============================
// BLOG DATA (10 posts)
// ==============================
const blogData = [
  {
    id: 1,
    title: "The Science Behind the Perfect Espresso Pull",
    category: "tips",
    author: "Marco Rossi",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80",
    excerpt: "From grind size to water temperature, every variable counts. We break down the variables that separate a good shot from a transcendent one.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">The Science Behind the Perfect Espresso Pull</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">A great espresso is one of the most complex beverages in the world — yet it takes less than 30 seconds to produce. That brevity is deceptive. Beneath every flawless shot lies a cascade of physics, chemistry, and craftsmanship.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">1. Grind Size</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Espresso requires a fine, consistent grind. Too coarse and water rushes through, producing a thin, sour shot. Too fine and you get over-extraction — bitter, harsh, and muddy. At Java Buzz, we dial in our grinders fresh every morning.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">2. Dose & Tamp</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">We use 18–20g of coffee per double shot. Tamping at approximately 30 pounds of pressure creates an even, compact puck so water distributes uniformly — no channeling, no weak spots.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">3. Water Temperature & Pressure</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Ideal extraction happens between 90–96°C (194–205°F) at 9 bars of pressure. Our La Marzocco machines maintain this with surgical precision. The result: a golden crema, bright acidity, and a lingering chocolate finish.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">4. Extraction Time</h3>
      <p style="color:#6b5040; line-height:1.8;">25–35 seconds. That's the window. Pull too fast, you're sour. Pull too slow, you're bitter. Hitting that sweet spot consistently is what separates a barista from an artist.</p>
    `
  },
  {
    id: 2,
    title: "Java Buzz Opens Second Location in Brooklyn!",
    category: "news",
    author: "Sarah Kim",
    date: "Nov 28, 2024",
    readTime: "3 min read",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
    excerpt: "We're thrilled to announce our second location opening on Bedford Ave, Williamsburg. Same warm vibes, new neighborhood.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">Java Buzz Opens Second Location in Brooklyn!</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">After five incredible years serving the Manhattan coffee community, we are overjoyed to announce that Java Buzz is coming to Williamsburg, Brooklyn — opening January 15th, 2025!</p>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">The new space at 456 Bedford Ave will feature our full menu, a dedicated brew bar for pour-overs and Aeropress, and a 40-seat indoor lounge with outdoor seating for spring and summer.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">What to Expect</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">We've partnered with a local Brooklyn architect to design a space that feels rooted in the neighborhood — exposed brick, reclaimed wood, and plenty of natural light flooding through floor-to-ceiling windows.</p>
      <p style="color:#6b5040; line-height:1.8;">Grand opening day will feature free drinks for the first 100 customers, live music from 10AM–2PM, and exclusive tastings of our new single-origin Kenyan roast. See you there!</p>
    `
  },
  {
    id: 3,
    title: "How to Make Café-Quality Cold Brew at Home",
    category: "recipes",
    author: "Aisha Patel",
    date: "Nov 10, 2024",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    excerpt: "No fancy equipment required. Just coarsely ground coffee, cold water, patience, and a mason jar.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">How to Make Café-Quality Cold Brew at Home</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Cold brew is the easiest way to elevate your home coffee game. No espresso machine, no steam wand — just time, good beans, and cold water.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">Ingredients</h3>
      <ul style="color:#6b5040; margin-bottom:16px; line-height:2; padding-left:20px;">
        <li>100g coarsely ground coffee (medium-dark roast works best)</li>
        <li>800ml cold filtered water</li>
        <li>Large mason jar or pitcher</li>
        <li>Fine mesh strainer + cheesecloth</li>
      </ul>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">Steps</h3>
      <ol style="color:#6b5040; line-height:2; padding-left:20px;">
        <li>Add grounds to jar. Pour cold water over them. Stir gently.</li>
        <li>Cover and refrigerate for 12–18 hours. Longer = stronger.</li>
        <li>Strain through cheesecloth-lined sieve. Discard grounds.</li>
        <li>Dilute concentrate 1:1 with water or milk. Serve over ice.</li>
      </ol>
      <p style="color:#6b5040; margin-top:16px; line-height:1.8;">Keeps refrigerated for up to 2 weeks. Use our Java Buzz Ethiopian beans for best results — available in-store!</p>
    `
  },
  {
    id: 4,
    title: "Ethiopia: The Birthplace of Coffee Culture",
    category: "culture",
    author: "Daniel Tesfaye",
    date: "Oct 22, 2024",
    readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&q=80",
    excerpt: "Legend has it a goat herder named Kaldi noticed his goats dancing with unusual energy after eating red berries. The rest is history.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">Ethiopia: The Birthplace of Coffee Culture</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Long before coffee became a global commodity, it grew wild in the highlands of Ethiopia's Kaffa region. According to legend, around the 9th century, a goat herder named Kaldi noticed his flock behaving with unusual energy after munching on red berries from a wild shrub.</p>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Whether or not this story is literally true, Ethiopia's relationship with coffee is undeniably ancient and deeply cultural. The Ethiopian coffee ceremony — called Buna — is one of the most important social rituals in the country.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">The Buna Ceremony</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">The host roasts green beans over charcoal, grinds them in a mortar, and brews them in a clay pot called a jebena. Three rounds of coffee are served — the first is strongest, each subsequent round more diluted — symbolizing a journey from strength to peace.</p>
      <p style="color:#6b5040; line-height:1.8;">At Java Buzz, we source directly from cooperatives in Yirgacheffe and Sidamo, honoring this tradition with every shot we pull.</p>
    `
  },
  {
    id: 5,
    title: "5 Ways to Upgrade Your Morning Coffee Routine",
    category: "tips",
    author: "Leila Nguyen",
    date: "Oct 5, 2024",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    excerpt: "Small changes, big impact. From freshly grinding your beans to using a gooseneck kettle, here's how to transform your at-home brew.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">5 Ways to Upgrade Your Morning Coffee Routine</h2>
      <ol style="color:#6b5040; padding-left:20px; line-height:2.2;">
        <li><strong>Buy whole beans and grind fresh.</strong> Pre-ground coffee starts losing flavor within 15 minutes. A simple burr grinder changes everything.</li>
        <li><strong>Use filtered water.</strong> Coffee is 98% water. Tap water with high mineral content or chlorine ruins even the finest beans.</li>
        <li><strong>Store beans correctly.</strong> Airtight container, room temperature, away from sunlight. NOT in the freezer — condensation damages them.</li>
        <li><strong>Invest in a gooseneck kettle.</strong> Precise pouring control dramatically improves pour-over results. Temperature control is a bonus.</li>
        <li><strong>Bloom your grounds.</strong> For pour-over, add twice the weight of coffee in water first, wait 30 seconds. This releases CO2 and enables even extraction.</li>
      </ol>
      <p style="color:#6b5040; margin-top:20px; line-height:1.8;">Start with one upgrade at a time. You'll be amazed how quickly your morning cup transforms.</p>
    `
  },
  {
    id: 6,
    title: "Behind the Bar: A Day in the Life of Our Head Barista",
    category: "culture",
    author: "Tom Okafor",
    date: "Sep 18, 2024",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
    excerpt: "5:30AM. The alarm rings. Tom Okafor — our head barista and 2023 Northeast Regional Latte Art Champion — is already thinking about the day's grind.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">Behind the Bar: A Day in the Life of Our Head Barista</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Tom Okafor's day begins before dawn. By 6AM, he's already at the bar — calibrating grinders, checking espresso extraction times, and tasting the first pull of the day to ensure it meets Java Buzz's uncompromising standards.</p>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">"Every day is different," Tom says, pulling a flawless rosette into a flat white. "The humidity changes, the beans age — we're constantly adapting. That's what I love about this craft."</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">The Latte Art Championship</h3>
      <p style="color:#6b5040; line-height:1.8;">Tom placed first in the 2023 Northeast Regional Latte Art Championship with a six-pour phoenix pattern that wowed judges. He's now training for nationals. "Coffee is my canvas," he says simply. We couldn't agree more.</p>
    `
  },
  {
    id: 7,
    title: "Our New Seasonal Menu: Autumn Harvest Edition",
    category: "news",
    author: "Sarah Kim",
    date: "Sep 1, 2024",
    readTime: "3 min read",
    img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80",
    excerpt: "Hello pumpkin spice, lavender honey, and a brand-new spiced chai that'll become your fall obsession.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">Our New Seasonal Menu: Autumn Harvest Edition</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">We are so excited to unveil our Autumn Harvest seasonal menu, available now through December 31st. Our kitchen and bar team spent three months developing these recipes, and we think you're going to love them.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">What's New</h3>
      <ul style="color:#6b5040; padding-left:20px; line-height:2.2;">
        <li><strong>Pumpkin Spice Latte</strong> — our twist uses real pumpkin purée, not syrup.</li>
        <li><strong>Lavender Honey Latte</strong> — house-made lavender syrup, local honey, oat milk.</li>
        <li><strong>Spiced Chai Latte</strong> — 8-spice masala blend brewed fresh daily.</li>
        <li><strong>Apple Cider Americano</strong> — espresso meets local pressed apple cider. Seasonal perfection.</li>
      </ul>
      <p style="color:#6b5040; margin-top:16px; line-height:1.8;">Stop by and try them before they're gone!</p>
    `
  },
  {
    id: 8,
    title: "Latte Art 101: Milk Texturing Made Simple",
    category: "tips",
    author: "Marco Rossi",
    date: "Aug 14, 2024",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80",
    excerpt: "Great latte art starts with great milk texture. Here's how to steam milk to the consistency of warm, liquid velvet.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">Latte Art 101: Milk Texturing Made Simple</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Silky latte art isn't magic — it's technique. The good news: with practice and the right guidance, anyone can learn to texture milk properly.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">The Goal: Micro-Foam</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">You're aiming for milk with the consistency of wet paint — thousands of tiny bubbles so small they're barely visible. This is called micro-foam. It flows, integrates with espresso, and holds patterns.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">Technique in 4 Steps</h3>
      <ol style="color:#6b5040; padding-left:20px; line-height:2.2;">
        <li>Purge the steam wand. Always.</li>
        <li>Submerge tip just below surface, tilt pitcher at 45°.</li>
        <li>Introduce air for the first 2 seconds (you'll hear a hiss), then submerge deeper.</li>
        <li>Whirlpool the milk until it reaches 65°C (150°F). Stop immediately.</li>
      </ol>
      <p style="color:#6b5040; margin-top:16px; line-height:1.8;">Tap the pitcher to break any large bubbles, swirl to integrate. Pour immediately. Practice daily, and you'll surprise yourself within two weeks.</p>
    `
  },
  {
    id: 9,
    title: "The Rise of Single-Origin Coffee: Why It Matters",
    category: "culture",
    author: "Daniel Tesfaye",
    date: "Jul 30, 2024",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&q=80",
    excerpt: "Single-origin isn't just a marketing buzzword. It's a commitment to transparency, traceability, and paying farmers what their craft deserves.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">The Rise of Single-Origin Coffee: Why It Matters</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Walk into any specialty coffee shop today and you'll see words like "Yirgacheffe," "Huila," or "Sumatra" printed on bags and menus. These aren't just exotic decorations — they represent a fundamental shift in how coffee is sourced, sold, and valued.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">What Is Single-Origin?</h3>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">Single-origin coffee comes from one specific country, region, or even a single farm. Unlike blends — which mix beans from multiple sources to achieve consistency — single-origin coffees showcase the unique terroir of their growing environment.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">Why Java Buzz Sources Single-Origin</h3>
      <p style="color:#6b5040; line-height:1.8;">We pay 30–40% above commodity price to our farm partners. We visit them. We know their names. When you taste our Ethiopian Yirgacheffe and notice blueberry and jasmine notes, that's not an accident — it's the result of altitude, rainfall, and generations of agricultural knowledge. We're just proud to share it.</p>
    `
  },
  {
    id: 10,
    title: "3-Ingredient Espresso Brownies Recipe",
    category: "recipes",
    author: "Aisha Patel",
    date: "Jul 12, 2024",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    excerpt: "Dense, fudgy, intensely chocolatey brownies with a double shot of Java Buzz espresso baked right in. Your weekends just got better.",
    content: `
      <h2 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin-bottom:16px;">3-Ingredient Espresso Brownies Recipe</h2>
      <p style="color:#6b5040; margin-bottom:16px; line-height:1.8;">We know, we know — 3 ingredients sounds suspicious. But these brownies are real, and they're spectacular. The espresso intensifies the chocolate flavor without making them taste like coffee.</p>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">Ingredients</h3>
      <ul style="color:#6b5040; padding-left:20px; line-height:2.2;">
        <li>400g dark chocolate (70%+), chopped</li>
        <li>4 large eggs</li>
        <li>2 double shots Java Buzz espresso (~60ml total)</li>
      </ul>
      <h3 style="font-family:'Playfair Display',serif; color:#4a2c1a; margin:24px 0 12px;">Method</h3>
      <ol style="color:#6b5040; padding-left:20px; line-height:2.2;">
        <li>Preheat oven to 180°C / 350°F. Line 8x8" pan with parchment.</li>
        <li>Melt chocolate in a bain-marie. Let cool 5 minutes.</li>
        <li>Whisk eggs until doubled in volume (about 4 minutes with a hand mixer).</li>
        <li>Fold chocolate into eggs in thirds. Stir in espresso.</li>
        <li>Pour into pan. Bake 18–20 minutes. Center should still wobble slightly.</li>
        <li>Cool completely before cutting. Refrigerate for fudgier texture.</li>
      </ol>
      <p style="color:#6b5040; margin-top:16px; line-height:1.8;">Top with flaky sea salt. Serve with — obviously — a Java Buzz cortado.</p>
    `
  }
];
