export const styleAspects = ['Layout', 'Imagery', 'Feel', 'Colour theme'] as const;
export const galleryCategories = ['All', 'Shops', 'Trades', 'Professional services', 'Bookings & learning', 'Apps & portals', 'Directories & maps', 'Trade & ecommerce', 'Operations & logistics'] as const;

export const examples = [
  {
    "slug": "flowers",
    "name": "Florist delivery shop",
    "brand": "Petal Post",
    "category": "Shops",
    "description": "Shop by occasion or palette, then pick a delivery date and add a gift note. Seasonal arrangements take centre stage.",
    "subPages": [
      "The flower edit",
      "Delivery options",
      "Delivery date",
      "Gift note"
    ]
  },
  {
    "slug": "garden",
    "name": "Garden centre",
    "brand": "Greenbank Nursery",
    "category": "Shops",
    "description": "Shoppers can choose plants for their light and soil conditions, check nursery stock and reserve their order for collection.",
    "subPages": [
      "Plant finder",
      "Plant care",
      "Nursery stock API",
      "Click and collect"
    ]
  },
  {
    "slug": "property",
    "name": "Estate agency",
    "brand": "Acre House",
    "category": "Professional services",
    "description": "Buyers can search a map, inspect a floor plan and book a viewing. The agency can manage applicants in its CRM and keep listings up to date from a property feed.",
    "subPages": [
      "Property details",
      "Map search",
      "Viewing diary",
      "Applicant CRM",
      "Floor plan",
      "Property feed API"
    ]
  },
  {
    "slug": "builder",
    "name": "Builders and extensions",
    "brand": "Oakfield Building",
    "category": "Trades",
    "description": "Show homeowners completed extensions, collect plans and site photos, and book an initial visit with the builder.",
    "subPages": [
      "Recent projects",
      "Project brief",
      "Plans and photos",
      "Site visits"
    ]
  },
  {
    "slug": "mechanic",
    "name": "Mechanics and garages",
    "brand": "Park Road Garage",
    "category": "Trades",
    "description": "Drivers can choose a service, share vehicle details and pick a workshop slot. The garage can turn the booking into a job card.",
    "subPages": [
      "Workshop services",
      "Workshop diary",
      "Vehicle details",
      "Job cards"
    ]
  },
  {
    "slug": "bakery",
    "name": "Bakery and cake shop",
    "brand": "Mill Street Bakery",
    "category": "Shops",
    "description": "Sell fresh loaves for collection, take celebration-cake enquiries and give the bakery a daily preparation list.",
    "subPages": [
      "Daily bake",
      "Collection slots",
      "Cake enquiry",
      "Bake list"
    ]
  },
  {
    "slug": "conservatory",
    "name": "Conservatory installers",
    "brand": "Westgate Conservatories",
    "category": "Trades",
    "description": "Compare lean-to, Edwardian and garden-room designs, browse installations and book a measured survey with the fitting team.",
    "subPages": [
      "Design gallery",
      "Glazing options",
      "Survey diary",
      "Quote follow-up"
    ]
  },
  {
    "slug": "fashion",
    "name": "Fashion boutique",
    "brand": "ARLO / FORM",
    "category": "Shops",
    "description": "Build collections around strong lookbook imagery. Shoppers can compare colours and sizes, see how a piece fits and add the right variant to their basket.",
    "subPages": [
      "New arrivals",
      "Product details",
      "Size guide",
      "Basket"
    ]
  },
  {
    "slug": "roofer",
    "name": "Roofers",
    "brand": "Ridgeline Roofing",
    "category": "Trades",
    "description": "Customers can choose a repair or replacement, see the service area and attach roof photos to a quote request before a survey.",
    "subPages": [
      "Roofing services",
      "Coverage map",
      "Quote photos",
      "Survey diary"
    ]
  },
  {
    "slug": "tiler",
    "name": "Wall and floor tilers",
    "brand": "Field Tile Co.",
    "category": "Trades",
    "description": "Let clients browse kitchen and bathroom finishes and send their room measurements, tile choice and photos for a quote.",
    "subPages": [
      "Recent tile work",
      "Finish options",
      "Room measurements",
      "Quote requests"
    ]
  },
  {
    "slug": "cycles",
    "name": "Cycle shop and workshop",
    "brand": "Bridge Cycles",
    "category": "Shops",
    "description": "Help riders compare bikes by size and use, check availability from a supplier feed and book a workshop service.",
    "subPages": [
      "Bike finder",
      "Size and fit",
      "Supplier stock API",
      "Workshop booking"
    ]
  },
  {
    "slug": "home",
    "name": "Homeware shop",
    "brand": "Room & Grain",
    "category": "Shops",
    "description": "Arrange homeware by room, finish and material. Styled photography shows scale, while a product page keeps dimensions and delivery easy to find.",
    "subPages": [
      "Living room",
      "Object details",
      "Material options",
      "Delivery slot"
    ]
  },
  {
    "slug": "trade",
    "name": "Wholesale parts portal",
    "brand": "Index Supply",
    "category": "Apps & portals",
    "description": "Give trade buyers a part-number search, quantity pricing and a quote list. A production version can connect stock and pricing to a supplier feed or ERP.",
    "subPages": [
      "Parts lookup",
      "Trade quote",
      "Stock API",
      "Account orders"
    ]
  },
  {
    "slug": "salon",
    "name": "Salon booking site",
    "brand": "Studio Lune",
    "category": "Bookings & learning",
    "description": "Help clients choose a treatment, stylist and appointment. Put duration, price and availability together to reduce back-and-forth messages.",
    "subPages": [
      "Treatments",
      "Book a visit",
      "Client record",
      "Visit reminder"
    ]
  },
  {
    "slug": "coffee",
    "name": "Coffee & equipment shop",
    "brand": "Roast Assembly",
    "category": "Shops",
    "description": "Bring products and brewing guides together. Customers can compare equipment, learn how to use it and buy the pieces that suit their routine.",
    "subPages": [
      "Brew equipment",
      "Brew guide",
      "Product details",
      "Order tracking"
    ]
  },
  {
    "slug": "accountancy",
    "name": "Accountancy practice",
    "brand": "Ledger & Lane",
    "category": "Professional services",
    "description": "Give small-business owners a clear choice between bookkeeping, accounts and tax support. Introduce the team and turn service questions into consultations.",
    "subPages": [
      "Our services",
      "Meet the team",
      "Consultation diary",
      "Client documents"
    ]
  },
  {
    "slug": "atelier",
    "name": "Made-to-measure menswear",
    "brand": "Cut & Measure",
    "category": "Shops",
    "description": "A customer can explore suit cloths, reserve a fitting and share their preferences with the tailor before they arrive. The studio can track each commission through to collection.",
    "subPages": [
      "Cloth library",
      "Fitting diary",
      "Commission tracker",
      "Order details"
    ]
  },
  {
    "slug": "trades",
    "name": "Local trades website",
    "brand": "Current Works",
    "category": "Trades",
    "description": "Show homeowners the jobs you take on and the areas you cover. A short job enquiry helps your team decide who to send and what to bring.",
    "subPages": [
      "Our services",
      "Service area",
      "Job enquiry",
      "Job board"
    ]
  },
  {
    "slug": "skincare",
    "name": "Beauty & skincare shop",
    "brand": "Dew Studio",
    "category": "Shops",
    "description": "Organise skincare by concern and routine. Texture-led product pages explain what each item does and how to use it before purchase.",
    "subPages": [
      "The routine",
      "Product details",
      "Routine finder",
      "Basket"
    ]
  },
  {
    "slug": "lessons",
    "name": "Teaching & lesson platform",
    "brand": "Tempo Lessons",
    "category": "Bookings & learning",
    "description": "Help a learner choose a level and see what comes next. A teacher profile and lesson calendar make the first booking straightforward.",
    "subPages": [
      "Lesson paths",
      "Book a session",
      "Teacher profile",
      "Learner progress"
    ]
  },
  {
    "slug": "reception",
    "name": "AI receptionist service",
    "brand": "Relay Desk",
    "category": "Apps & portals",
    "description": "Show how calls are answered, screened and handed to a person. A sample conversation helps the buyer decide whether the service fits their front desk.",
    "subPages": [
      "Call routing",
      "Request a demo",
      "Team handover",
      "Call summary"
    ]
  },
  {
    "slug": "sport",
    "name": "Sports equipment store",
    "brand": "Range Athletics",
    "category": "Shops",
    "description": "Let buyers compare equipment by training goal and available space. Technical specifications sit beside product images so people can buy with confidence.",
    "subPages": [
      "Training gear",
      "Compare products",
      "Stock feed",
      "Basket"
    ]
  },
  {
    "slug": "kitchen",
    "name": "Cookery school",
    "brand": "Sunday Table",
    "category": "Bookings & learning",
    "description": "Let guests browse practical classes, see remaining seats and reserve a place. A booking gives the kitchen a class list with dietary requirements and triggers the joining instructions.",
    "subPages": [
      "Class menu",
      "Seat availability",
      "Class register",
      "Joining email"
    ]
  },
  {
    "slug": "survey",
    "name": "Building surveyors",
    "brand": "Brickline Survey",
    "category": "Professional services",
    "description": "Help buyers choose a survey, check whether you cover their postcode and request an inspection. The office can assign the enquiry and give the client a place to collect their report.",
    "subPages": [
      "Survey types",
      "Coverage map",
      "Inspection diary",
      "Client reports"
    ]
  },
  {
    "slug": "maker",
    "name": "Maker’s shop",
    "brand": "Made by Rowan",
    "category": "Shops",
    "description": "A craft shop pairs workshop photography with simple product pages. Buyers can see the materials, browse pieces and enquire about a bespoke order.",
    "subPages": [
      "The collection",
      "The workshop",
      "Custom request",
      "Order book"
    ]
  },
  {
    "slug": "architecture",
    "name": "Architecture studio",
    "brand": "Plane Studio",
    "category": "Professional services",
    "description": "Lead with finished spaces and let a visitor explore the brief, materials and plans behind each project before contacting the studio.",
    "subPages": [
      "Project archive",
      "Studio approach",
      "Project map",
      "Brief builder"
    ]
  },
  {
    "slug": "directory",
    "name": "Local business directory",
    "brand": "Town Atlas",
    "category": "Apps & portals",
    "description": "Help residents find a service by location and category. Each listing gives a business space for its details, opening times and enquiry link.",
    "subPages": [
      "Browse categories",
      "Business profile",
      "Nearby map",
      "Listing reviews"
    ]
  },
  {
    "slug": "clinic",
    "name": "Private clinic website",
    "brand": "Fern Practice",
    "category": "Bookings & learning",
    "description": "Introduce practitioners, explain treatments in plain language and guide patients to a suitable appointment or reception contact.",
    "subPages": [
      "Our practitioners",
      "Visit the clinic",
      "Appointment times",
      "Visit confirmation"
    ]
  },
  {
    "slug": "freight",
    "name": "Freight and parcel tracking",
    "brand": "Yardline",
    "category": "Apps & portals",
    "description": "A shipper can follow a consignment on a map and see the latest carrier scan. Delivery exceptions open a case for the service team with the shipment details attached.",
    "subPages": [
      "Shipment map",
      "Carrier scans API",
      "Delivery exceptions",
      "Proof of delivery"
    ]
  },
  {
    "slug": "photo",
    "name": "Photography portfolio",
    "brand": "Still North",
    "category": "Professional services",
    "description": "Use large photographs to show a recognisable style. Galleries for portraits, products and events help clients enquire about the right kind of shoot.",
    "subPages": [
      "Selected series",
      "Book a shoot",
      "Client gallery",
      "Proof delivery"
    ]
  },
  {
    "slug": "calculator",
    "name": "Interactive quote calculator",
    "brand": "Scope Studio",
    "category": "Apps & portals",
    "description": "Let a visitor choose a project type and options, see an indicative estimate, and send those choices to your team for a tailored quote.",
    "subPages": [
      "Project options",
      "Estimate summary",
      "Quote pipeline",
      "Quote email"
    ]
  },
  {
    "slug": "operations",
    "name": "Office workflow dashboard",
    "brand": "Orbit Office",
    "category": "Apps & portals",
    "description": "Give an office team one place to see requests, owners and deadlines. Show which tasks need attention and where a CRM integration could remove repeat data entry.",
    "subPages": [
      "Team tasks",
      "Project overview",
      "CRM events API",
      "Team notification"
    ]
  },
  {
    "slug": "townsquare",
    "name": "National business directory",
    "brand": "TownSquare",
    "category": "Directories & maps",
    "description": "A searchable directory connecting residents with local services, venues and organisations. Demonstrates location-based discovery, map results, verified profiles, events, memberships and directory administration.",
    "subPages": [
      "Map & radius search",
      "Category directory",
      "Events calendar",
      "Listing CRM"
    ]
  },
  {
    "slug": "wholesale",
    "name": "Wholesale trading portal",
    "brand": "Northstar Trade",
    "category": "Trade & ecommerce",
    "description": "A trade-only ordering experience with supplier catalogues, customer-specific pricing, stock visibility, quote baskets, repeat orders and connections to inventory or ERP systems.",
    "subPages": [
      "Supplier catalogue",
      "Live stock API",
      "Trade price lists",
      "Order management"
    ]
  },
  {
    "slug": "marketplace",
    "name": "Multi-vendor fashion marketplace",
    "brand": "Common Thread",
    "category": "Trade & ecommerce",
    "description": "An editorial-led marketplace with independent sellers, inclusive fashion photography, product variants, seller storefronts, basket and checkout journeys.",
    "subPages": [
      "Seller profiles",
      "Product collections",
      "Size & colour variants",
      "Orders dashboard"
    ]
  },
  {
    "slug": "autoparts",
    "name": "Automotive parts finder",
    "brand": "MotorMatch",
    "category": "Apps & portals",
    "description": "A vehicle-first parts catalogue that helps customers identify compatible components by registration, make or model, with supplier stock and pricing connections.",
    "subPages": [
      "Vehicle registration",
      "Parts compatibility",
      "Supplier stock API",
      "Quote basket"
    ]
  },
  {
    "slug": "travel",
    "name": "Travel and tourism platform",
    "brand": "Atlas & Away",
    "category": "Bookings & learning",
    "description": "A destination discovery and booking experience combining searchable places, interactive maps, accommodation, local guides, availability and trip enquiries.",
    "subPages": [
      "Interactive destination map",
      "Accommodation search",
      "Booking calendar",
      "Travel CRM"
    ]
  },
  {
    "slug": "crm",
    "name": "CRM and business automation",
    "brand": "RelayFlow",
    "category": "Apps & portals",
    "description": "A connected workspace for customer records, sales pipelines, tasks, reminders, email follow-up, team activity and integrations with existing business systems.",
    "subPages": [
      "Contact database",
      "Pipeline stages",
      "Workflow triggers",
      "API connections"
    ]
  },
  {
    "slug": "rental",
    "name": "Property rental platform",
    "brand": "KeyNest Living",
    "category": "Professional services",
    "description": "A rental platform for tenants and landlords with property availability, applications, viewing requests, document checklists and a management dashboard.",
    "subPages": [
      "Rental search & map",
      "Application tracker",
      "Viewing calendar",
      "Landlord CRM"
    ]
  },
  {
    "slug": "education",
    "name": "Online education platform",
    "brand": "BrightPath Academy",
    "category": "Bookings & learning",
    "description": "A learning environment with course discovery, teacher and student accounts, interactive lessons, progress tracking, assessments and completion certificates.",
    "subPages": [
      "Course catalogue",
      "Teacher dashboard",
      "Learning progress",
      "Certificates"
    ]
  },
  {
    "slug": "construction",
    "name": "Construction project portal",
    "brand": "Foundry Build",
    "category": "Professional services",
    "description": "A project-led website for construction and trade businesses, with project galleries, service-area enquiries, quote requests and a customer job-status portal.",
    "subPages": [
      "Project gallery",
      "Quote builder",
      "Job tracker",
      "Customer CRM"
    ]
  },
  {
    "slug": "health",
    "name": "Healthcare appointment platform",
    "brand": "Willow Health",
    "category": "Bookings & learning",
    "description": "A professional clinic experience introducing practitioners and services, with appointment requests, opening information, reminders and clear patient contact routes.",
    "subPages": [
      "Practitioner directory",
      "Appointment calendar",
      "Patient enquiries",
      "Reminder workflow"
    ]
  },
  {
    "slug": "restaurant",
    "name": "Restaurant ordering platform",
    "brand": "Saffron Table",
    "category": "Shops",
    "description": "A restaurant website combining menus, online ordering, collection and delivery choices, table reservations, customer accounts and loyalty features.",
    "subPages": [
      "Digital menu",
      "Order management",
      "Reservation calendar",
      "Customer loyalty"
    ]
  },
  {
    "slug": "recruitment",
    "name": "Recruitment marketplace",
    "brand": "PeopleFoundry",
    "category": "Apps & portals",
    "description": "A two-sided recruitment platform connecting candidates and employers through searchable vacancies, candidate profiles, applications and recruiter pipelines.",
    "subPages": [
      "Job search filters",
      "Candidate profiles",
      "Application pipeline",
      "Employer CRM"
    ]
  },
  {
    "slug": "wellness",
    "name": "Beauty and wellness platform",
    "brand": "Mosaic Wellness",
    "category": "Bookings & learning",
    "description": "A premium, inclusive beauty and wellness experience with treatment discovery, practitioner profiles, online booking, product sales and customer memberships.",
    "subPages": [
      "Treatment catalogue",
      "Practitioner profiles",
      "Booking calendar",
      "Membership CRM"
    ]
  },
  {
    "slug": "logistics",
    "name": "Logistics and distribution portal",
    "brand": "Routewise Logistics",
    "category": "Operations & logistics",
    "description": "A connected customer portal for shipment tracking, delivery status, warehouse visibility, dispatch updates and integrations with inventory or transport systems.",
    "subPages": [
      "Live shipment map",
      "Delivery tracking",
      "Warehouse inventory API",
      "Customer notifications"
    ]
  },
  {
    "slug": "intelligence",
    "name": "AI business intelligence dashboard",
    "brand": "SignalWorks",
    "category": "Operations & logistics",
    "description": "A decision-support dashboard bringing sales, marketing, customer and operational data into one view, with scheduled reports and AI-assisted summaries.",
    "subPages": [
      "Analytics dashboard",
      "Marketing performance",
      "CRM data connections",
      "Scheduled reports"
    ]
  }
];

export const availableStyleChoices = examples.flatMap(example => styleAspects.map(aspect => example.name + ' · ' + aspect));
