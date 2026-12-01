export const styleAspects = ['Layout', 'Imagery', 'Feel', 'Colour theme'] as const;
export const galleryCategories = ['All', 'Shops', 'Professional services', 'Bookings & learning', 'Apps & portals', 'Directories & maps', 'Trade & ecommerce', 'Operations & logistics'] as const;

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
    ],
    "modules": ["Property search & map", "Viewing calendar", "Valuation enquiries", "Agent CRM pipeline"]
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
    ],
    "modules": ["Interactive map search", "Business profiles", "Events calendar", "Directory admin"]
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
  },
  {
    "slug": "townsquare",
    "name": "National business directory",
    "category": "Directories & maps",
    "brand": "TownSquare",
    "description": "A searchable directory connecting residents with local services, venues and organisations. Demonstrates location-based discovery, map results, verified profiles, events, memberships and directory administration.",
    "subPages": ["Interactive map search", "Business profile"],
    "modules": ["Map & radius search", "Category directory", "Events calendar", "Listing CRM"]
  },
  {
    "slug": "wholesale",
    "name": "Wholesale trading portal",
    "category": "Trade & ecommerce",
    "brand": "Northstar Trade",
    "description": "A trade-only ordering experience with supplier catalogues, customer-specific pricing, stock visibility, quote baskets, repeat orders and connections to inventory or ERP systems.",
    "subPages": ["Trade catalogue", "Customer account"],
    "modules": ["Supplier catalogue", "Live stock API", "Trade price lists", "Order management"]
  },
  {
    "slug": "marketplace",
    "name": "Multi-vendor fashion marketplace",
    "category": "Trade & ecommerce",
    "brand": "Common Thread",
    "description": "An editorial-led marketplace with independent sellers, inclusive fashion photography, product variants, seller storefronts, basket and checkout journeys.",
    "subPages": ["Designer storefronts", "Product details"],
    "modules": ["Seller profiles", "Product collections", "Size & colour variants", "Orders dashboard"]
  },
  {
    "slug": "autoparts",
    "name": "Automotive parts finder",
    "category": "Apps & portals",
    "brand": "MotorMatch",
    "description": "A vehicle-first parts catalogue that helps customers identify compatible components by registration, make or model, with supplier stock and pricing connections.",
    "subPages": ["Vehicle lookup", "Compatible parts"],
    "modules": ["Vehicle registration", "Parts compatibility", "Supplier stock API", "Quote basket"]
  },
  {
    "slug": "travel",
    "name": "Travel and tourism platform",
    "category": "Bookings & learning",
    "brand": "Atlas & Away",
    "description": "A destination discovery and booking experience combining searchable places, interactive maps, accommodation, local guides, availability and trip enquiries.",
    "subPages": ["Explore destinations", "Stay details"],
    "modules": ["Interactive destination map", "Accommodation search", "Booking calendar", "Travel CRM"]
  },
  {
    "slug": "crm",
    "name": "CRM and business automation",
    "category": "Apps & portals",
    "brand": "RelayFlow",
    "description": "A connected workspace for customer records, sales pipelines, tasks, reminders, email follow-up, team activity and integrations with existing business systems.",
    "subPages": ["Sales pipeline", "Customer record"],
    "modules": ["Contact database", "Pipeline stages", "Workflow triggers", "API connections"]
  },
  {
    "slug": "rental",
    "name": "Property rental platform",
    "category": "Professional services",
    "brand": "KeyNest Living",
    "description": "A rental platform for tenants and landlords with property availability, applications, viewing requests, document checklists and a management dashboard.",
    "subPages": ["Available rentals", "Landlord dashboard"],
    "modules": ["Rental search & map", "Application tracker", "Viewing calendar", "Landlord CRM"]
  },
  {
    "slug": "education",
    "name": "Online education platform",
    "category": "Bookings & learning",
    "brand": "BrightPath Academy",
    "description": "A learning environment with course discovery, teacher and student accounts, interactive lessons, progress tracking, assessments and completion certificates.",
    "subPages": ["Course library", "Student progress"],
    "modules": ["Course catalogue", "Teacher dashboard", "Learning progress", "Certificates"]
  },
  {
    "slug": "construction",
    "name": "Construction project portal",
    "category": "Professional services",
    "brand": "Foundry Build",
    "description": "A project-led website for construction and trade businesses, with project galleries, service-area enquiries, quote requests and a customer job-status portal.",
    "subPages": ["Project portfolio", "Request a quote"],
    "modules": ["Project gallery", "Quote builder", "Job tracker", "Customer CRM"]
  },
  {
    "slug": "health",
    "name": "Healthcare appointment platform",
    "category": "Bookings & learning",
    "brand": "Willow Health",
    "description": "A professional clinic experience introducing practitioners and services, with appointment requests, opening information, reminders and clear patient contact routes.",
    "subPages": ["Practitioner profiles", "Appointment booking"],
    "modules": ["Practitioner directory", "Appointment calendar", "Patient enquiries", "Reminder workflow"]
  },
  {
    "slug": "restaurant",
    "name": "Restaurant ordering platform",
    "category": "Shops",
    "brand": "Saffron Table",
    "description": "A restaurant website combining menus, online ordering, collection and delivery choices, table reservations, customer accounts and loyalty features.",
    "subPages": ["Menu & ordering", "Table reservation"],
    "modules": ["Digital menu", "Order management", "Reservation calendar", "Customer loyalty"]
  },
  {
    "slug": "recruitment",
    "name": "Recruitment marketplace",
    "category": "Apps & portals",
    "brand": "PeopleFoundry",
    "description": "A two-sided recruitment platform connecting candidates and employers through searchable vacancies, candidate profiles, applications and recruiter pipelines.",
    "subPages": ["Search vacancies", "Employer workspace"],
    "modules": ["Job search filters", "Candidate profiles", "Application pipeline", "Employer CRM"]
  },
  {
    "slug": "wellness",
    "name": "Beauty and wellness platform",
    "category": "Bookings & learning",
    "brand": "Mosaic Wellness",
    "description": "A premium, inclusive beauty and wellness experience with treatment discovery, practitioner profiles, online booking, product sales and customer memberships.",
    "subPages": ["Treatments", "Book an appointment"],
    "modules": ["Treatment catalogue", "Practitioner profiles", "Booking calendar", "Membership CRM"]
  },
  {
    "slug": "logistics",
    "name": "Logistics and distribution portal",
    "category": "Operations & logistics",
    "brand": "Routewise Logistics",
    "description": "A connected customer portal for shipment tracking, delivery status, warehouse visibility, dispatch updates and integrations with inventory or transport systems.",
    "subPages": ["Track a shipment", "Operations dashboard"],
    "modules": ["Live shipment map", "Delivery tracking", "Warehouse inventory API", "Customer notifications"]
  },
  {
    "slug": "intelligence",
    "name": "AI business intelligence dashboard",
    "category": "Operations & logistics",
    "brand": "SignalWorks",
    "description": "A decision-support dashboard bringing sales, marketing, customer and operational data into one view, with scheduled reports and AI-assisted summaries.",
    "subPages": ["Performance overview", "Insight reports"],
    "modules": ["Analytics dashboard", "Marketing performance", "CRM data connections", "Scheduled reports"]
  }
];

export const availableStyleChoices = examples.flatMap(example => styleAspects.map(aspect => example.name + ' · ' + aspect));
