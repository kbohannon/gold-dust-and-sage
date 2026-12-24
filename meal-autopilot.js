// Gold Dust & Sage — Tirzepatide-Friendly Meal Prep & Grocery Autopilot (2-for-1 Health + Debt Freedom!)

export const RECIPES = [
  {
    id: "green-chile-wraps",
    title: "Green Chile Turkey Lettuce Wraps",
    slot: "dinner",
    tags: ["15-min", "high-protein"],
    protein: 38,
    fiber: 7,
    mins: 15,
    cost: 4.25,
    store: "Kroger",
    note: "Lean, bright, and zero grease — your weeknight classic.",
    ingredients: [
      { item: "93% lean ground turkey (1 lb)", aisle: "Meat & Seafood", store: "Kroger" },
      { item: "Diced green chiles (4 oz can)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Butter lettuce heads (2)", aisle: "Produce", store: "Kroger" },
      { item: "Black beans (1 can, rinsed)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Plain nonfat Greek yogurt (for crema)", aisle: "Dairy & Eggs", store: "Costco" },
      { item: "Fresh limes (2)", aisle: "Produce", store: "Kroger" }
    ]
  },
  {
    id: "med-shrimp-bowl",
    title: "Mediterranean Grilled Shrimp Bowl",
    slot: "dinner",
    tags: ["15-min", "seafood", "high-protein", "shot-gentle"],
    protein: 42,
    fiber: 8,
    mins: 15,
    cost: 5.5,
    store: "Costco",
    note: "Light on the stomach, huge protein punch, zero heaviness.",
    ingredients: [
      { item: "Wild raw peeled shrimp (1 lb)", aisle: "Meat & Seafood", store: "Costco" },
      { item: "English cucumber (1)", aisle: "Produce", store: "Kroger" },
      { item: "Cherry tomatoes (1 pint)", aisle: "Produce", store: "Kroger" },
      { item: "Microwave quinoa & brown rice pouches (2)", aisle: "Pantry & Tinned Fish", store: "Costco" },
      { item: "Crumbled feta cheese", aisle: "Dairy & Eggs", store: "Kroger" },
      { item: "Tzatziki dip", aisle: "Dairy & Eggs", store: "Costco" }
    ]
  },
  {
    id: "lemon-herb-cod",
    title: "Lemon Herb Baked Cod & Warm Greens",
    slot: "dinner",
    tags: ["shot-gentle", "seafood", "high-protein", "15-min"],
    protein: 40,
    fiber: 6,
    mins: 18,
    cost: 5.75,
    store: "Costco",
    note: "Ultra-gentle shot-day dinner — flaky white fish, lemon, and tender spinach.",
    ingredients: [
      { item: "Wild Alaskan cod fillets (1 lb)", aisle: "Meat & Seafood", store: "Costco" },
      { item: "Fresh baby spinach (1 tub)", aisle: "Produce", store: "Costco" },
      { item: "Fresh lemons (2)", aisle: "Produce", store: "Kroger" },
      { item: "Asparagus bunch", aisle: "Produce", store: "Kroger" },
      { item: "Cannellini white beans (1 can)", aisle: "Pantry & Tinned Fish", store: "Kroger" }
    ]
  },
  {
    id: "rotisserie-white-bean-soup",
    title: "Rotisserie Chicken & White Bean Cozy Soup",
    slot: "dinner",
    tags: ["shot-gentle", "15-min", "high-protein"],
    protein: 36,
    fiber: 9,
    mins: 15,
    cost: 3.4,
    store: "Costco",
    note: "Soothing, high-fiber, broth-forward — effortless on low-appetite shot days.",
    ingredients: [
      { item: "Costco Rotisserie Chicken (shredded)", aisle: "Meat & Seafood", store: "Costco" },
      { item: "Chicken bone broth (2 cartons)", aisle: "Pantry & Tinned Fish", store: "Costco" },
      { item: "Great Northern beans (2 cans)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Baby carrots & celery pack", aisle: "Produce", store: "Kroger" },
      { item: "Fresh baby spinach (1 tub)", aisle: "Produce", store: "Costco" }
    ]
  },
  {
    id: "sheet-pan-salmon",
    title: "Sheet-Pan Honey Garlic Salmon & Broccoli",
    slot: "dinner",
    tags: ["seafood", "high-protein", "15-min"],
    protein: 41,
    fiber: 6,
    mins: 20,
    cost: 6.25,
    store: "Costco",
    note: "Omega-3 powerhouse for Chapter 48 hormones, skin, and strength.",
    ingredients: [
      { item: "Atlantic or wild salmon fillets (4-pack)", aisle: "Meat & Seafood", store: "Costco" },
      { item: "Broccoli florets bag", aisle: "Produce", store: "Costco" },
      { item: "Sweet potatoes (2 medium)", aisle: "Produce", store: "Kroger" },
      { item: "Low-sodium soy sauce or tamari", aisle: "Pantry & Tinned Fish", store: "Kroger" }
    ]
  },
  {
    id: "turkey-taco-skillet",
    title: "15-Min High-Protein Turkey & Zucchini Skillet",
    slot: "dinner",
    tags: ["15-min", "high-protein"],
    protein: 37,
    fiber: 8,
    mins: 15,
    cost: 3.8,
    store: "Kroger",
    note: "Beats Taco Bell every single time — and saves $25+ on a busy weeknight.",
    ingredients: [
      { item: "93% lean ground turkey (1 lb)", aisle: "Meat & Seafood", store: "Kroger" },
      { item: "Zucchini (2 medium)", aisle: "Produce", store: "Kroger" },
      { item: "Fire-roasted diced tomatoes (1 can)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Black beans (1 can)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Low-carb high-fiber tortillas (1 pack)", aisle: "Bakery & Frozen", store: "Kroger" }
    ]
  },
  {
    id: "miso-ginger-broth-bowl",
    title: "Miso Ginger Chicken & Edamame Broth Bowl",
    slot: "dinner",
    tags: ["shot-gentle", "15-min", "high-protein"],
    protein: 35,
    fiber: 7,
    mins: 12,
    cost: 4.1,
    store: "Kroger",
    note: "Ginger calms tirzepatide nausea while delivering warm, cozy comfort.",
    ingredients: [
      { item: "Chicken bone broth (1 carton)", aisle: "Pantry & Tinned Fish", store: "Costco" },
      { item: "Shelled frozen edamame (1 bag)", aisle: "Bakery & Frozen", store: "Kroger" },
      { item: "Pre-cooked grilled chicken strips", aisle: "Meat & Seafood", store: "Costco" },
      { item: "White miso paste & fresh ginger", aisle: "Produce", store: "Kroger" },
      { item: "Shredded matchstick carrots", aisle: "Produce", store: "Kroger" }
    ]
  },
  {
    id: "chicken-tzatziki-pita",
    title: "Greek Chicken, Cucumber & Tzatziki Plates",
    slot: "dinner",
    tags: ["15-min", "high-protein", "shot-gentle"],
    protein: 40,
    fiber: 6,
    mins: 12,
    cost: 4.6,
    store: "Costco",
    note: "Zero-cook assembly using Costco chicken skewers + crisp veggies.",
    ingredients: [
      { item: "Mediterranean chicken skewers (Costco)", aisle: "Meat & Seafood", store: "Costco" },
      { item: "Tzatziki dip", aisle: "Dairy & Eggs", store: "Costco" },
      { item: "Mini cucumbers (1 bag)", aisle: "Produce", store: "Costco" },
      { item: "Roasted red pepper hummus", aisle: "Dairy & Eggs", store: "Costco" },
      { item: "Whole wheat pita rounds", aisle: "Bakery & Frozen", store: "Kroger" }
    ]
  },
  {
    id: "fishwife-sourdough-lunch",
    title: "Fishwife Tinned Salmon & Avocado Tartine",
    slot: "lunch",
    tags: ["seafood", "15-min", "lunch"],
    protein: 32,
    fiber: 8,
    mins: 5,
    cost: 5.0,
    store: "Kroger",
    note: "Your iconic Tinned Fish Era meets a 5-minute library desk lunch!",
    ingredients: [
      { item: "Tinned smoked salmon or trout (2 tins)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Artisan sourdough loaf", aisle: "Bakery & Frozen", store: "Kroger" },
      { item: "Avocados (3)", aisle: "Produce", store: "Costco" },
      { item: "Pickled red onions & capers", aisle: "Pantry & Tinned Fish", store: "Kroger" }
    ]
  },
  {
    id: "cathedral-bento-box",
    title: "Cathedral Desk Protein Bistro Box",
    slot: "lunch",
    tags: ["shot-gentle", "15-min", "lunch", "high-protein"],
    protein: 36,
    fiber: 7,
    mins: 5,
    cost: 3.75,
    store: "Costco",
    note: "Graze between bells — turkey roll-ups, cottage cheese, berries & edamame.",
    ingredients: [
      { item: "Oven-roasted sliced turkey breast", aisle: "Meat & Seafood", store: "Costco" },
      { item: "Good Culture cottage cheese cups (4-pack)", aisle: "Dairy & Eggs", store: "Kroger" },
      { item: "Raspberries & blackberries (2 packs)", aisle: "Produce", store: "Costco" },
      { item: "Roasted almonds or pumpkin seeds", aisle: "Pantry & Tinned Fish", store: "Costco" }
    ]
  },
  {
    id: "greek-yogurt-chicken-salad",
    title: "Crunchy Apple & Greek Yogurt Chicken Salad",
    slot: "lunch",
    tags: ["shot-gentle", "lunch", "high-protein"],
    protein: 38,
    fiber: 6,
    mins: 10,
    cost: 3.5,
    store: "Costco",
    note: "Beats McAlister's and lasts 3 school lunches from one 10-minute prep.",
    ingredients: [
      { item: "Costco Rotisserie Chicken (shredded)", aisle: "Meat & Seafood", store: "Costco" },
      { item: "Plain nonfat Greek yogurt", aisle: "Dairy & Eggs", store: "Costco" },
      { item: "Honeycrisp apples (3)", aisle: "Produce", store: "Kroger" },
      { item: "Celery hearts & red grapes", aisle: "Produce", store: "Kroger" },
      { item: "High-fiber seed crackers", aisle: "Pantry & Tinned Fish", store: "Costco" }
    ]
  },
  {
    id: "med-tuna-chickpea-salad",
    title: "Mediterranean Tuna, Chickpea & Herb Bowl",
    slot: "lunch",
    tags: ["seafood", "15-min", "lunch", "high-protein"],
    protein: 37,
    fiber: 9,
    mins: 8,
    cost: 3.25,
    store: "Kroger",
    note: "Zero microwave needed in the library — fresh, zesty, and fiber-rich.",
    ingredients: [
      { item: "Safe Catch or albacore tuna pouches (3)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "Chickpeas (1 can)", aisle: "Pantry & Tinned Fish", store: "Kroger" },
      { item: "English cucumber & cherry tomatoes", aisle: "Produce", store: "Kroger" },
      { item: "Kalamata olives & lemon vinaigrette", aisle: "Pantry & Tinned Fish", store: "Kroger" }
    ]
  },
  {
    id: "berry-chia-yogurt-bowl",
    title: "Greek Yogurt, Chia, Berries & Protein Crunch",
    slot: "breakfast",
    tags: ["shot-gentle", "15-min", "high-protein"],
    protein: 34,
    fiber: 10,
    mins: 3,
    cost: 2.6,
    store: "Costco",
    note: "Hits 1/3 of your daily fiber & protein before 1st period.",
    ingredients: [
      { item: "Plain nonfat Greek yogurt (large tub)", aisle: "Dairy & Eggs", store: "Costco" },
      { item: "Organic chia seeds & flax", aisle: "Pantry & Tinned Fish", store: "Costco" },
      { item: "Fresh blueberries & raspberries", aisle: "Produce", store: "Costco" },
      { item: "Vanilla collagen or whey protein powder", aisle: "Pantry & Tinned Fish", store: "Costco" }
    ]
  },
  {
    id: "cottage-egg-bites",
    title: "Spinach & Feta Cottage Cheese Egg Bites (Prep 12)",
    slot: "breakfast",
    tags: ["shot-gentle", "high-protein"],
    protein: 28,
    fiber: 3,
    mins: 20,
    cost: 2.1,
    store: "Kroger",
    note: "Bake once Sunday — grab two warm bites every school morning.",
    ingredients: [
      { item: "Pasture-raised eggs (18-count)", aisle: "Dairy & Eggs", store: "Costco" },
      { item: "Low-fat cottage cheese (16 oz)", aisle: "Dairy & Eggs", store: "Kroger" },
      { item: "Fresh baby spinach (1 tub)", aisle: "Produce", store: "Costco" },
      { item: "Crumbled feta cheese", aisle: "Dairy & Eggs", store: "Kroger" }
    ]
  }
];

const AISLE_ORDER = [
  "Produce",
  "Meat & Seafood",
  "Dairy & Eggs",
  "Pantry & Tinned Fish",
  "Bakery & Frozen",
  "Custom & Household"
];

export function defaultMealPlan() {
  return {
    shotDay: "Sunday",
    selectedIds: [
      "rotisserie-white-bean-soup",
      "med-shrimp-bowl",
      "green-chile-wraps",
      "sheet-pan-salmon",
      "cathedral-bento-box",
      "greek-yogurt-chicken-salad",
      "berry-chia-yogurt-bowl"
    ],
    checkedItems: {},
    customGroceries: [
      { item: "Electrolyte packets (for Shot Day hydration)", aisle: "Custom & Household", store: "Costco" },
      { item: "Sparkling water / iced tea bags", aisle: "Custom & Household", store: "Kroger" }
    ],
    driveThruAvoided: 3,
    storeFilter: "All",
    recipeFilter: "all"
  };
}

export function buildGroceryList(mealPlan) {
  const map = new Map();
  const selected = RECIPES.filter((r) => mealPlan.selectedIds.includes(r.id));
  selected.forEach((recipe) => {
    recipe.ingredients.forEach((ing) => {
      const key = ing.item.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          key,
          item: ing.item,
          aisle: ing.aisle,
          store: ing.store,
          recipes: [recipe.title]
        });
      } else {
        const existing = map.get(key);
        if (!existing.recipes.includes(recipe.title)) existing.recipes.push(recipe.title);
      }
    });
  });

  (mealPlan.customGroceries || []).forEach((c, idx) => {
    const key = "custom::" + c.item.toLowerCase();
    if (!map.has(key)) {
      map.set(key, {
        key,
        item: c.item,
        aisle: c.aisle || "Custom & Household",
        store: c.store || "Kroger",
        recipes: ["Custom item"],
        customIdx: idx
      });
    }
  });

  const all = Array.from(map.values()).filter(
    (x) => mealPlan.storeFilter === "All" || x.store === mealPlan.storeFilter
  );

  const grouped = {};
  AISLE_ORDER.forEach((a) => { grouped[a] = []; });
  all.forEach((entry) => {
    const aisle = grouped[entry.aisle] ? entry.aisle : "Custom & Household";
    grouped[aisle].push(entry);
  });

  return { selected, grouped, totalItems: all.length };
}

export function renderKitchenView({ state, save, renderAll, toast, floatPetals, esc }) {
  if (!state.mealPlan) state.mealPlan = defaultMealPlan();
  const mp = state.mealPlan;
  const container = document.getElementById("kitchenAutopilotRoot");
  if (!container) return;

  const { selected, grouped, totalItems } = buildGroceryList(mp);
  const dinners = selected.filter((r) => r.slot === "dinner");
  const lunches = selected.filter((r) => r.slot === "lunch");
  const breakfasts = selected.filter((r) => r.slot === "breakfast");

  const avgDinnerProtein = dinners.length
    ? Math.round(dinners.reduce((s, r) => s + r.protein, 0) / dinners.length)
    : 0;
  const avgLunchProtein = lunches.length
    ? Math.round(lunches.reduce((s, r) => s + r.protein, 0) / lunches.length)
    : 0;
  const avgBkProtein = breakfasts.length
    ? Math.round(breakfasts.reduce((s, r) => s + r.protein, 0) / breakfasts.length)
    : 30;
  const estDailyProtein = avgDinnerProtein + avgLunchProtein + avgBkProtein;
  const estWeeklyCost = Math.round(selected.reduce((s, r) => s + r.cost * 2.5, 0));
  const driveThruSaved = (mp.driveThruAvoided || 0) * 18;
  const checkedCount = Object.values(mp.checkedItems || {}).filter(Boolean).length;

  const filters = [
    { id: "all", label: "All 14 Meals" },
    { id: "shot-gentle", label: "💉 Shot-Day Gentle" },
    { id: "15-min", label: "⚡ 15-Min School Night" },
    { id: "lunch", label: "🎒 Cathedral Lunch" },
    { id: "seafood", label: "🐟 Mediterranean & Seafood" },
    { id: "high-protein", label: "🔥 35g+ Protein" }
  ];

  const visibleRecipes = RECIPES.filter((r) => {
    if (mp.recipeFilter === "all") return true;
    return r.tags.includes(mp.recipeFilter) || r.slot === mp.recipeFilter;
  });

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  container.innerHTML = `
    <!-- 2-for-1 Summary Ribbon -->
    <div class="grid-3" style="margin-bottom:22px;">
      <div class="boho-card card-sage" style="padding:20px 22px;">
        <div class="kicker" style="color:var(--sage);">Chapter 48 · Daily Fuel</div>
        <div class="serif" style="font-size:2.3rem;font-weight:700;line-height:1.05;margin:4px 0;">~${estDailyProtein}g <span style="font-size:1.1rem;font-weight:500;color:var(--ink-muted);">protein/day</span></div>
        <p style="font-size:12.5px;color:var(--ink-muted);">${dinners.length} dinners · ${lunches.length} school lunches · ${breakfasts.length} breakfast preps selected</p>
      </div>

      <div class="boho-card card-ochre" style="padding:20px 22px;">
        <div class="kicker">2-for-1 Debt Freedom Impact</div>
        <div class="serif" style="font-size:2.3rem;font-weight:700;color:var(--terra);line-height:1.05;margin:4px 0;">$${driveThruSaved} <span style="font-size:1.1rem;font-weight:500;color:var(--ink-muted);">saved this week</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px;">
          <button class="boho-btn" style="padding:5px 12px;font-size:11.5px;" id="addAvoidedBtn">+1 Skipped Drive-Thru ($18)</button>
          <button class="boho-btn boho-btn-terra" style="padding:5px 12px;font-size:11.5px;" id="pourMealSavingsBtn">Pour $${driveThruSaved} → 30th ✦</button>
        </div>
      </div>

      <div class="boho-card card-blush" style="padding:20px 22px;">
        <div class="kicker">💉 Tirzepatide Shot-Day Rhythm</div>
        <div style="display:flex;align-items:center;gap:10px;margin:8px 0 6px;flex-wrap:wrap;">
          <label for="shotDaySelect" style="font-size:13px;font-weight:700;">Weekly Shot Day:</label>
          <select id="shotDaySelect" class="d-input" style="width:auto;padding:6px 12px;font-size:13px;">
            ${days.map((d) => `<option value="${d}" ${mp.shotDay === d ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
        <p style="font-size:12.5px;color:var(--ink-muted);">On <strong>${mp.shotDay}</strong> + the day after, lean on <em>Shot-Day Gentle</em> broth, fish &amp; yogurt bowls.</p>
      </div>
    </div>

    <div class="grid-12">
      <!-- LEFT: 5-Minute Weekly Recipe Picker -->
      <div class="boho-card col-7">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <div class="kicker">Step 1 · Tap Meals for This Week</div>
            <h2 class="serif" style="font-size:1.95rem;">High-Protein &amp; Shot-Gentle Menu</h2>
          </div>
          <button class="boho-btn boho-btn-terra" id="autoWeekBtn" style="padding:8px 15px;font-size:12.5px;">✨ Auto-Build My Week</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">
          ${filters
            .map(
              (f) => `
            <button class="soft-icon-btn ${mp.recipeFilter === f.id ? "active-pill" : ""}" data-rfilter="${f.id}" style="padding:6px 12px;font-size:12px;${
                mp.recipeFilter === f.id ? "background:var(--terra);color:#fcf9f3;border-color:var(--terra);" : ""
              }">${f.label}</button>
          `
            )
            .join("")}
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(235px, 1fr));gap:12px;">
          ${visibleRecipes
            .map((r) => {
              const picked = mp.selectedIds.includes(r.id);
              const isGentle = r.tags.includes("shot-gentle");
              return `
              <div data-toggle-recipe="${r.id}" style="cursor:pointer;padding:15px 16px;border-radius:18px;border:1.5px solid ${
                picked ? "var(--terra)" : "var(--border)"
              };background:${
                picked ? "var(--terra-soft)" : "var(--surface-tint)"
              };display:flex;flex-direction:column;justify-content:space-between;gap:8px;transition:all 0.2s ease;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                    <span class="kicker" style="font-size:9.5px;color:${isGentle ? "var(--sage)" : "var(--terra)"};">
                      ${r.slot.toUpperCase()} · ${r.mins}m ${isGentle ? "· 💉 GENTLE" : ""}
                    </span>
                    <span style="width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;background:${
                      picked ? "var(--terra)" : "transparent"
                    };color:${picked ? "#fff" : "var(--ink-soft)"};border:1.5px solid ${
                      picked ? "var(--terra)" : "var(--border-warm)"
                    };">${picked ? "✓" : "+"}</span>
                  </div>
                  <div class="serif" style="font-size:1.25rem;font-weight:700;line-height:1.15;">${esc(r.title)}</div>
                  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">${esc(r.note)}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--ink-soft);padding-top:6px;border-top:1px solid var(--border);">
                  <strong>${r.protein}g protein · ${r.fiber}g fiber</strong>
                  <span>~$${r.cost.toFixed(2)} · ${r.store}</span>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </div>

      <!-- RIGHT: Auto-Generated Aisle-Sorted Kroger & Costco Grocery List -->
      <div class="boho-card card-ochre col-5" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
          <div>
            <div class="kicker">Step 2 · Auto-Synced List (${checkedCount}/${totalItems})</div>
            <h2 class="serif" style="font-size:1.95rem;">Kroger &amp; Costco List</h2>
            <p style="font-size:12.5px;color:var(--ink-muted);">Est. grocery run: <strong>~$${estWeeklyCost}</strong> (covers ~2.5 servings/recipe)</p>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="soft-icon-btn" id="copyGroceryBtn" style="padding:6px 11px;font-size:11.5px;">📋 Copy</button>
            <button class="soft-icon-btn" id="clearChecksBtn" style="padding:6px 11px;font-size:11.5px;">Uncheck</button>
          </div>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["All", "Kroger", "Costco"]
            .map(
              (st) => `
            <button class="soft-icon-btn" data-storefilter="${st}" style="padding:5px 12px;font-size:12px;${
                mp.storeFilter === st ? "background:var(--sage);color:#fcf9f3;border-color:var(--sage);" : ""
              }">${st === "All" ? "All Stores" : st}</button>
          `
            )
            .join("")}
          <button class="soft-icon-btn" id="addCustomGroceryBtn" style="padding:5px 12px;font-size:12px;">+ Add Item</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;max-height:560px;overflow-y:auto;padding-right:4px;">
          ${AISLE_ORDER.map((aisle) => {
            const list = grouped[aisle] || [];
            if (!list.length) return "";
            return `
              <div>
                <div class="kicker" style="font-size:10px;color:var(--sage);margin-bottom:6px;">${aisle}</div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${list
                    .map((g) => {
                      const done = Boolean(mp.checkedItems[g.key]);
                      return `
                      <div class="stone ${done ? "done" : ""}" data-check-grocery="${esc(g.key)}" style="padding:9px 12px;">
                        <span class="stone-seal" style="width:19px;height:19px;font-size:10px;">✓</span>
                        <div class="stone-txt" style="font-size:13.5px;">
                          <div>${esc(g.item)}</div>
                          <div style="font-size:11px;color:var(--ink-soft);">${esc(g.store)} · ${esc(g.recipes[0])}${g.recipes.length > 1 ? ` +${g.recipes.length - 1}` : ""}</div>
                        </div>
                        ${
                          typeof g.customIdx === "number"
                            ? `<button class="subtle-x" data-del-custom="${g.customIdx}">×</button>`
                            : ""
                        }
                      </div>
                    `;
                    })
                    .join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  // Wire interactions
  container.querySelectorAll("[data-rfilter]").forEach((btn) => {
    btn.onclick = () => {
      mp.recipeFilter = btn.dataset.rfilter;
      save();
      renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
    };
  });

  container.querySelectorAll("[data-storefilter]").forEach((btn) => {
    btn.onclick = () => {
      mp.storeFilter = btn.dataset.storefilter;
      save();
      renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
    };
  });

  container.querySelectorAll("[data-toggle-recipe]").forEach((card) => {
    card.onclick = () => {
      const id = card.dataset.toggleRecipe;
      const idx = mp.selectedIds.indexOf(id);
      if (idx >= 0) mp.selectedIds.splice(idx, 1);
      else mp.selectedIds.push(id);
      save();
      renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
    };
  });

  container.querySelectorAll("[data-check-grocery]").forEach((row) => {
    row.onclick = (e) => {
      if (e.target.closest("[data-del-custom]")) return;
      const k = row.dataset.checkGrocery;
      mp.checkedItems[k] = !mp.checkedItems[k];
      save();
      renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
    };
  });

  container.querySelectorAll("[data-del-custom]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      mp.customGroceries.splice(Number(btn.dataset.delCustom), 1);
      save();
      renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
    };
  });

  container.querySelector("#shotDaySelect").onchange = (e) => {
    mp.shotDay = e.target.value;
    save();
    toast(`Shot day set to ${mp.shotDay} — gentle meals prioritized 🌿`);
    renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
  };

  container.querySelector("#autoWeekBtn").onclick = () => {
    const gentleDinners = RECIPES.filter((r) => r.slot === "dinner" && r.tags.includes("shot-gentle"));
    const otherDinners = RECIPES.filter((r) => r.slot === "dinner" && !r.tags.includes("shot-gentle"));
    const lunchList = RECIPES.filter((r) => r.slot === "lunch");
    const bkList = RECIPES.filter((r) => r.slot === "breakfast");
    const pickRandom = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);
    mp.selectedIds = [
      ...pickRandom(gentleDinners, 2),
      ...pickRandom(otherDinners, 2),
      ...pickRandom(lunchList, 2),
      ...pickRandom(bkList, 1)
    ].map((r) => r.id);
    mp.checkedItems = {};
    save();
    floatPetals();
    toast("Fresh 7-meal high-protein + shot-gentle week built! 🌿");
    renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
  };

  container.querySelector("#addAvoidedBtn").onclick = () => {
    mp.driveThruAvoided = (mp.driveThruAvoided || 0) + 1;
    save();
    floatPetals();
    toast("Another $18 kept out of the drive-thru! ✦");
    renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
  };

  container.querySelector("#pourMealSavingsBtn").onclick = () => {
    const amt = (mp.driveThruAvoided || 0) * 18;
    if (amt <= 0) {
      toast("Tap '+1 Skipped Drive-Thru' first whenever you eat at home!");
      return;
    }
    state.pausedSaved = (state.pausedSaved || 0) + amt;
    if (state.milestones?.[0]) state.milestones[0].saved += amt;
    mp.driveThruAvoided = 0;
    save();
    renderAll();
    floatPetals();
    toast(`Poured $${amt} of meal-prep savings into your 30th Anniversary! ✦`);
  };

  container.querySelector("#copyGroceryBtn").onclick = () => {
    const lines = [`Gold Dust & Sage — Weekly Grocery List (${mp.storeFilter})`];
    AISLE_ORDER.forEach((a) => {
      const items = (grouped[a] || []).filter((x) => !mp.checkedItems[x.key]);
      if (items.length) {
        lines.push(`\n${a.toUpperCase()}:`);
        items.forEach((x) => lines.push(`- [ ] ${x.item} (${x.store})`));
      }
    });
    navigator.clipboard?.writeText(lines.join("\n"));
    toast("Aisle-sorted grocery list copied to clipboard 📋");
  };

  container.querySelector("#clearChecksBtn").onclick = () => {
    mp.checkedItems = {};
    save();
    toast("Grocery checkmarks cleared for a fresh shop 🌿");
    renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
  };

  container.querySelector("#addCustomGroceryBtn").onclick = () => {
    const drawerBg = document.getElementById("drawerBg");
    const drawerPanel = document.getElementById("drawerPanel");
    drawerPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h2 class="serif" style="font-size:1.9rem;">Add Grocery Item</h2>
        <button class="soft-icon-btn" id="closeGroX">✕</button>
      </div>
      <div class="d-field"><label>Item</label><input class="d-input" id="groItem" placeholder="e.g., Fairlife chocolate protein shakes" /></div>
      <div class="d-field">
        <label>Store</label>
        <select class="d-input" id="groStore">
          <option value="Kroger">Kroger</option>
          <option value="Costco">Costco</option>
        </select>
      </div>
      <div class="d-field">
        <label>Aisle</label>
        <select class="d-input" id="groAisle">
          ${AISLE_ORDER.map((a) => `<option value="${a}">${a}</option>`).join("")}
        </select>
      </div>
      <button class="boho-btn boho-btn-terra" style="justify-content:center;padding:12px;" id="groSave">Add to List ✦</button>
    `;
    drawerBg.classList.add("open");
    drawerPanel.querySelector("#closeGroX").onclick = () => drawerBg.classList.remove("open");
    setTimeout(() => drawerPanel.querySelector("#groItem")?.focus(), 40);
    drawerPanel.querySelector("#groSave").onclick = () => {
      const val = drawerPanel.querySelector("#groItem").value.trim();
      if (!val) return;
      mp.customGroceries.unshift({
        item: val,
        store: drawerPanel.querySelector("#groStore").value,
        aisle: drawerPanel.querySelector("#groAisle").value
      });
      save();
      drawerBg.classList.remove("open");
      toast(`Added "${val}" to grocery list 🌿`);
      renderKitchenView({ state, save, renderAll, toast, floatPetals, esc });
    };
  };
}
