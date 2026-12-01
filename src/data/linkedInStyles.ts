export const styleAspects = ['Layout', 'Imagery', 'Feel', 'Colour theme'] as const;
export const galleryCategories = ['All', 'Shops', 'Professional services', 'Bookings & learning', 'Apps & portals'] as const;

export const examples = [
  {
    "slug": "maker",
    "name": "Maker’s shop",
    "category": "Shops",
    "brand": "Made by Rowan",
    "description": "A craft shop pairs workshop photography with simple product pages. Buyers can see the materials, browse pieces and enquire about a bespoke order.",
    "subPages": [
      "The collection",
      "The workshop"
    ]
  },
  {
    "slug": "accountancy",
    "name": "Accountancy practice",
    "category": "Professional services",
    "brand": "Ledger & Lane",
    "description": "Give small-business owners a clear choice between bookkeeping, accounts and tax support. Introduce the team and turn service questions into consultations.",
    "subPages": [
      "Our services",
      "Meet the team"
    ]
  },
  {
    "slug": "fashion",
    "name": "Fashion boutique",
    "category": "Shops",
    "brand": "ARLO / FORM",
    "description": "Build collections around strong lookbook imagery. Shoppers can compare colours and sizes, see how a piece fits and add the right variant to their basket.",
    "subPages": [
      "New arrivals",
      "Product details"
    ]
  },
  {
    "slug": "reception",
    "name": "AI receptionist service",
    "category": "Apps & portals",
    "brand": "Relay Desk",
    "description": "Show how calls are answered, screened and handed to a person. A sample conversation helps the buyer decide whether the service fits their front desk.",
    "subPages": [
      "Call routing",
      "Request a demo"
    ]
  },
  {
    "slug": "property",
    "name": "Estate agency",
    "category": "Professional services",
    "brand": "Acre House",
    "description": "Put property photos, location and key facts together. Buyers can shortlist a home and arrange a viewing from the listing.",
    "subPages": [
      "Property details",
      "Book a viewing"
    ]
  },
  {
    "slug": "skincare",
    "name": "Beauty & skincare shop",
    "category": "Shops",
    "brand": "Dew Studio",
    "description": "Organise skincare by concern and routine. Texture-led product pages explain what each item does and how to use it before purchase.",
    "subPages": [
      "The routine",
      "Product details"
    ]
  },
  {
    "slug": "salon",
    "name": "Salon booking site",
    "category": "Bookings & learning",
    "brand": "Studio Lune",
    "description": "Help clients choose a treatment, stylist and appointment. Put duration, price and availability together to reduce back-and-forth messages.",
    "subPages": [
      "Treatments",
      "Book a visit"
    ]
  },
  {
    "slug": "trade",
    "name": "Wholesale parts portal",
    "category": "Apps & portals",
    "brand": "Index Supply",
    "description": "Give trade buyers a part-number search, quantity pricing and a quote list. A production version can connect stock and pricing to a supplier feed or ERP.",
    "subPages": [
      "Parts lookup",
      "Trade quote"
    ]
  },
  {
    "slug": "home",
    "name": "Homeware shop",
    "category": "Shops",
    "brand": "Room & Grain",
    "description": "Arrange homeware by room, finish and material. Styled photography shows scale, while a product page keeps dimensions and delivery easy to find.",
    "subPages": [
      "Living room",
      "Object details"
    ]
  },
  {
    "slug": "trades",
    "name": "Local trades website",
    "category": "Professional services",
    "brand": "Current Works",
    "description": "Show homeowners the jobs you take on and the areas you cover. A short job enquiry helps your team decide who to send and what to bring.",
    "subPages": [
      "Our services",
      "Service area"
    ]
  },
  {
    "slug": "coffee",
    "name": "Coffee & equipment shop",
    "category": "Shops",
    "brand": "Roast Assembly",
    "description": "Bring products and brewing guides together. Customers can compare equipment, learn how to use it and buy the pieces that suit their routine.",
    "subPages": [
      "Brew equipment",
      "Brew guide"
    ]
  },
  {
    "slug": "lessons",
    "name": "Teaching & lesson platform",
    "category": "Bookings & learning",
    "brand": "Tempo Lessons",
    "description": "Help a learner choose a level and see what comes next. A teacher profile and lesson calendar make the first booking straightforward.",
    "subPages": [
      "Lesson paths",
      "Book a session"
    ]
  },
  {
    "slug": "architecture",
    "name": "Architecture studio",
    "category": "Professional services",
    "brand": "Plane Studio",
    "description": "Lead with finished spaces and let a visitor explore the brief, materials and plans behind each project before contacting the studio.",
    "subPages": [
      "Project archive",
      "Studio approach"
    ]
  },
  {
    "slug": "sport",
    "name": "Sports equipment store",
    "category": "Shops",
    "brand": "Range Athletics",
    "description": "Let buyers compare equipment by training goal and available space. Technical specifications sit beside product images so people can buy with confidence.",
    "subPages": [
      "Training gear",
      "Compare products"
    ]
  },
  {
    "slug": "directory",
    "name": "Local business directory",
    "category": "Apps & portals",
    "brand": "Town Atlas",
    "description": "Help residents find a service by location and category. Each listing gives a business space for its details, opening times and enquiry link.",
    "subPages": [
      "Browse categories",
      "Business profile"
    ]
  },
  {
    "slug": "clinic",
    "name": "Private clinic website",
    "category": "Bookings & learning",
    "brand": "Fern Practice",
    "description": "Introduce practitioners, explain treatments in plain language and guide patients to a suitable appointment or reception contact.",
    "subPages": [
      "Our practitioners",
      "Visit the clinic"
    ]
  },
  {
    "slug": "photo",
    "name": "Photography portfolio",
    "category": "Professional services",
    "brand": "Still North",
    "description": "Use large photographs to show a recognisable style. Galleries for portraits, products and events help clients enquire about the right kind of shoot.",
    "subPages": [
      "Selected series",
      "Book a shoot"
    ]
  },
  {
    "slug": "calculator",
    "name": "Interactive quote calculator",
    "category": "Apps & portals",
    "brand": "Scope Studio",
    "description": "Let a visitor choose a project type and options, see an indicative estimate, and send those choices to your team for a tailored quote.",
    "subPages": [
      "Project options",
      "Estimate summary"
    ]
  },
  {
    "slug": "flowers",
    "name": "Florist delivery shop",
    "category": "Shops",
    "brand": "Petal Post",
    "description": "Shop by occasion or palette, then pick a delivery date and add a gift note. Seasonal arrangements take centre stage.",
    "subPages": [
      "The flower edit",
      "Delivery options"
    ]
  },
  {
    "slug": "operations",
    "name": "Office workflow dashboard",
    "category": "Apps & portals",
    "brand": "Orbit Office",
    "description": "Give an office team one place to see requests, owners and deadlines. Show which tasks need attention and where a CRM integration could remove repeat data entry.",
    "subPages": [
      "Team tasks",
      "Project overview"
    ]
  }
];

export const availableStyleChoices = examples.flatMap(example => styleAspects.map(aspect => example.name + ' · ' + aspect));
