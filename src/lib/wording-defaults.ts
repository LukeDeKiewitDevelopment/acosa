/* Website wording: every fixed phrase the site uses, with the wording it
   had before it became editable. Keystatic (Website wording) and the content
   schema are both built from this list, so a box left empty shows this
   default. Words in {curly brackets} are filled in by the site. */

export type WordingField = {
  label: string;
  help: string;
  value: string;
  multiline?: boolean;
};

export const WORDING = {
  messages: {
    label: "Emails and WhatsApp messages",
    fields: {
      generalEmailSubject: {
        label: "General email subject",
        help: "The subject line when a visitor clicks an ACOSA email link that has no subject of its own.",
        value: "General ACOSA Enquiry",
      },
      bookingEmailSubject: {
        label: "Accommodation request email: subject",
        help: 'Used by the "send your requirements" email buttons on the home, contact and For Companies pages.',
        value:
          "ACOSA | Business Accommodation Enquiry – [Location / Company Name]",
      },
      bookingEmailBody: {
        label: "Accommodation request email: text",
        help: "The text already typed into that email for the visitor to fill in.",
        value:
          "Hello ACOSA Team,\n\nI'm looking for suitable business accommodation and would appreciate assistance identifying relevant options.\n\n1. Accommodation requirements\n\nPreferred location / business node:\n\nCheck-in date:\n\nCheck-out date:\n\nNumber of travellers:\n\nNumber of rooms required:\n\nApproximate budget per room, per night:\n\n2. Business travel requirements\n\nPlease indicate any essential requirements:\n\nReliable Wi-Fi and workspace\n\nSecure parking\n\nBackup power\n\nBreakfast\n\nExtended-stay accommodation\n\nOther:\n\n3. Company and contact details\n\nCompany name (if applicable):\n\nContact person:\n\nContact number:\n\nEmail address:\n\n4. Additional information\n\nPlease share any specific requirements, preferred proximity to a workplace or project site, or other information that may help ACOSA identify suitable accommodation.\n\nThank you. I look forward to hearing from you.\n\nKind regards,\n\n[Your Name]",
        multiline: true,
      },
      applicationEmailSubject: {
        label: "Listing application email: subject",
        help: "Used by the apply buttons on the List Your Property and contact pages.",
        value: "ACOSA | Property Listing Application Request – [Property Name]",
      },
      applicationEmailBody: {
        label: "Listing application email: text",
        help: "The text already typed into that email for the property owner to fill in.",
        value:
          "Hello ACOSA Team,\n\nI am interested in listing my property with ACOSA and would like to request the official property application form.\n\nProperty details\n\nProperty / Establishment Name:\n\nProperty Location (Suburb, City, Province):\n\nAccommodation Type (Guesthouse, Lodge, B&B, etc.):\n\nNumber of Guest Rooms / Units:\n\nWebsite or Social Media Page (if available):\n\nContact details\n\nContact Person:\n\nContact Number:\n\nEmail Address:\n\nPlease send me the official ACOSA Property Application Form and information about the next steps in the review and onboarding process.\n\nI understand that submitting this enquiry does not constitute an application approval or guarantee acceptance onto the ACOSA platform.\n\nKind regards,\n\n[Your Name]",
        multiline: true,
      },
      corporateRequirementsEmailSubject: {
        label: "For Companies hero email subject",
        help: "The second button at the top of the For Companies page, when it is an email button.",
        value: "Corporate Accommodation Requirements",
      },
      teamEmailSubject: {
        label: "For Companies teams email subject",
        help: "The second button in the Teams & Projects part, when it is an email button.",
        value: "Team or Project Accommodation Request",
      },
      corporateEnquiryEmailSubject: {
        label: "For Companies closing email subject",
        help: "The first button in the last part of the For Companies page, when it is an email button.",
        value: "Corporate Accommodation Enquiry",
      },
      propertyEmailSubject: {
        label: "Property enquiry email subject",
        help: "The subject when a visitor emails a property from its page. {property} is replaced with the property name.",
        value: "Enquiry via ACOSA: {property}",
      },
      defaultWhatsappMessage: {
        label: "Default WhatsApp message",
        help: "The message already typed in when a visitor opens an ACOSA WhatsApp chat, including the floating WhatsApp button.",
        value:
          "Hi ACOSA, I'm looking for business accommodation and would appreciate some assistance.",
        multiline: true,
      },
      homeWhatsappMessage: {
        label: "Home page WhatsApp message",
        help: 'The WhatsApp button in the "Human assistance" part of the home page.',
        value: "Hi ACOSA, I need help finding business accommodation.",
        multiline: true,
      },
      contactWhatsappMessage: {
        label: "Contact page WhatsApp message",
        help: "The WhatsApp booking button on the contact page.",
        value:
          "Hi ACOSA, I'm looking for business accommodation and would appreciate assistance.",
        multiline: true,
      },
      nodesWhatsappMessage: {
        label: "Business Nodes page WhatsApp message",
        help: 'The "ask ACOSA" WhatsApp button on the Business Nodes page.',
        value:
          "Hi ACOSA, I'm looking for business accommodation in [AREA]. Can you assist?",
        multiline: true,
      },
      nodeWhatsappMessage: {
        label: "Business node page WhatsApp message",
        help: "The WhatsApp button on each business node page. {node} is replaced with the node name.",
        value:
          "Hi ACOSA, I'm looking for business accommodation in {node}. Can you assist?",
        multiline: true,
      },
      teamWhatsappMessage: {
        label: "For Companies teams WhatsApp message",
        help: "The second button in the Teams & Projects part, when it is a WhatsApp button.",
        value:
          "Hi ACOSA, I need assistance finding accommodation for a team or project.",
        multiline: true,
      },
      corporateWhatsappMessage: {
        label: "For Companies closing WhatsApp message",
        help: "The second button in the last part of the For Companies page, when it is a WhatsApp button.",
        value:
          "Hi ACOSA, I'm arranging business accommodation and would appreciate some assistance.",
        multiline: true,
      },
      listingWhatsappMessage: {
        label: "List Your Property WhatsApp message",
        help: "WhatsApp buttons on the List Your Property page.",
        value:
          "Hi ACOSA, I'm interested in listing my property and would like some more information.",
        multiline: true,
      },
      propertyWhatsappMessage: {
        label: "Property WhatsApp message",
        help: "The message when a visitor WhatsApps a property from its page. {property} is replaced with the property name.",
        value:
          "Hi, I found {property} on ACOSA and would like to enquire about accommodation.",
        multiline: true,
      },
    },
  },
  general: {
    label: "Every page",
    fields: {
      findAccommodationButton: {
        label: "Header button",
        help: "The button at the top right of every page.",
        value: "Find Accommodation",
      },
      viewAllInMenu: {
        label: '"View all" in menus',
        help: "Shown at the bottom of a drop-down menu. {menu} is the menu item's name.",
        value: "View all {menu}",
      },
      footerTagline: {
        label: "Footer tagline",
        help: "The short line in the footer, under the logo.",
        value: "We open doors to amazing places.",
      },
      whatsappButtonLabel: {
        label: "Floating WhatsApp button name",
        help: "Shown when a visitor points at the round WhatsApp button.",
        value: "WhatsApp ACOSA",
      },
      defaultDescription: {
        label: "Fallback page description",
        help: "Used for Google when a page's Meta description box is empty.",
        value:
          "Vetted business accommodation across South Africa's key corporate nodes.",
        multiline: true,
      },
    },
  },
  cards: {
    label: "Property cards and search",
    fields: {
      approvedBadge: {
        label: "ACOSA Approved badge",
        help: "The badge on approved properties.",
        value: "ACOSA Approved",
      },
      approvedBadgeHint: {
        label: "ACOSA Approved badge hint",
        help: "Shown when a visitor points at the badge on a property page.",
        value: "What does ACOSA Approved mean?",
      },
      viewProperty: {
        label: "Card button",
        help: "The button on each property card.",
        value: "View Property",
      },
      searchLabel: {
        label: "Search box label",
        help: "The small label above the search box.",
        value: "Search",
      },
      searchPlaceholder: {
        label: "Search box hint",
        help: "The grey hint inside the empty search box.",
        value: "Property name, area or address",
      },
      provinceLabel: {
        label: "Province filter label",
        help: "",
        value: "Province",
      },
      allProvinces: {
        label: "Province filter: all",
        help: "",
        value: "All provinces",
      },
      nodeLabel: {
        label: "Business node filter label",
        help: "",
        value: "Business node",
      },
      allNodes: {
        label: "Business node filter: all",
        help: "",
        value: "All business nodes",
      },
      typeLabel: {
        label: "Property type filter label",
        help: "",
        value: "Property type",
      },
      allTypes: {
        label: "Property type filter: all",
        help: "",
        value: "All types",
      },
      resultOne: {
        label: "Result count: one",
        help: "",
        value: "1 property",
      },
      resultMany: {
        label: "Result count: more than one",
        help: "{count} is the number of properties.",
        value: "{count} properties",
      },
      resultFilteredSuffix: {
        label: "Result count ending when filtered",
        help: "Added after the count when a search or filter is used. Starts with a space.",
        value: " match your search",
      },
      clearFilters: {
        label: "Clear filters button",
        help: "",
        value: "Clear filters",
      },
      noMatches: {
        label: "No results message",
        help: "Shown when a search finds nothing.",
        value: "No properties match your search.",
      },
      comingSoon: {
        label: "No properties yet message",
        help: "Shown when there are no published properties at all.",
        value: "Our first ACOSA properties are coming soon.",
      },
    },
  },
  maps: {
    label: "Maps and business node lists",
    fields: {
      approvedCountOne: {
        label: "Properties page: approved count, one",
        help: "The small label under the number at the top of the Properties page.",
        value: "Approved property",
      },
      approvedCountMany: {
        label: "Properties page: approved count, more than one",
        help: "",
        value: "Approved properties",
      },
      nodeCountLabel: {
        label: "Properties page: node count label",
        help: "",
        value: "Business nodes",
      },
      exploreNodesLink: {
        label: "Properties page: link to Business Nodes",
        help: "",
        value: "Explore Business Nodes",
      },
      mapSummaryOne: {
        label: "Map summary, one node",
        help: "On the Properties page map. {count} is the number of nodes, {live} the number with properties.",
        value: "{count} business node · {live} with live accommodation",
      },
      mapSummaryMany: {
        label: "Map summary, more than one node",
        help: "",
        value: "{count} business nodes · {live} with live accommodation",
      },
      mapExploreOne: {
        label: "Small map button, one node",
        help: "On the List Your Property map. {region} is the region name.",
        value: "Explore {count} {region} business node",
      },
      mapExploreMany: {
        label: "Small map button, more than one node",
        help: "",
        value: "Explore {count} {region} business nodes",
      },
      explorerHint: {
        label: "Business Nodes map hint",
        help: "The line under the map on the Business Nodes page.",
        value:
          "Gold markers show business nodes with live ACOSA accommodation. Select a marker or a business node to view accommodation in that area.",
        multiline: true,
      },
      nodeStatusNone: {
        label: "Node with no properties",
        help: "Shown next to a node that has no published properties yet.",
        value: "Growing network",
      },
      nodeStatusOne: {
        label: "Node with one property",
        help: "",
        value: "1 ACOSA property",
      },
      nodeStatusMany: {
        label: "Node with more than one property",
        help: "{count} is the number of properties.",
        value: "{count} ACOSA properties",
      },
    },
  },
  propertyPage: {
    label: "Property pages",
    fields: {
      breadcrumbProperties: {
        label: "Breadcrumb link",
        help: "The first link in the small path above the photos.",
        value: "Properties",
      },
      fallbackTitle: {
        label: "Fallback page title",
        help: "Used when the property's SEO Page title is empty.",
        value: "{property} | ACOSA",
      },
      viewAllPhotos: {
        label: "View all photos button",
        help: "{count} is the number of photos.",
        value: "View all {count} photos",
      },
      enquireDirectlyLink: {
        label: "Link to the enquiry part",
        help: "Near the top of the page.",
        value: "Enquire directly with the property",
      },
      aboutHeading: {
        label: "About heading",
        help: "",
        value: "About this property",
      },
      facilitiesHeading: {
        label: "Facilities heading",
        help: "",
        value: "Facilities",
      },
      perfectForHeading: {
        label: "Perfect for heading",
        help: "",
        value: "Perfect for",
      },
      nearbyHeading: {
        label: "Nearby convenience heading",
        help: "",
        value: "Nearby convenience",
      },
      locationHeading: {
        label: "Location heading",
        help: "",
        value: "Location",
      },
      mapCaption: {
        label: "Small map caption",
        help: "{node} is the business node name.",
        value: "{node}, South Africa",
      },
      googleMapsLink: {
        label: "Google Maps link",
        help: "",
        value: "View on Google Maps",
      },
      reviewsHeading: {
        label: "Guest reviews heading",
        help: "",
        value: "Guest reviews",
      },
      enquiryEyebrow: {
        label: "Enquiry: small heading",
        help: "",
        value: "Direct enquiry",
      },
      enquiryHeading: {
        label: "Enquiry: heading",
        help: "{property} is the property name.",
        value: "Enquire with {property}",
      },
      enquiryNote: {
        label: "Enquiry: note",
        help: "",
        value: "Your enquiry goes directly to the property, not to ACOSA.",
      },
      emailButton: {
        label: "Email button",
        help: "",
        value: "Email the property",
      },
      whatsappButton: {
        label: "WhatsApp button",
        help: "",
        value: "WhatsApp the property",
      },
      callButton: {
        label: "Call button",
        help: "{phone} is the phone number.",
        value: "Call {phone}",
      },
      websiteButton: {
        label: "Website button",
        help: "",
        value: "Visit the property website",
      },
      helpHeading: {
        label: "Help: heading",
        help: "The box at the bottom of the page.",
        value: "Not sure this is the right fit?",
      },
      helpText: {
        label: "Help: text",
        help: "",
        value: "ACOSA can help you compare suitable options.",
      },
      helpButton: {
        label: "Help: button",
        help: "",
        value: "Ask ACOSA",
      },
      fallbackDescription: {
        label: "Fallback page description",
        help: "Used for Google when the property's Meta description is empty. {type} is the property type.",
        value: "{type} business accommodation at {property}.",
      },
    },
  },
  nodePage: {
    label: "Business node pages",
    fields: {
      heroEyebrow: {
        label: "Top: small heading",
        help: "Above the node name.",
        value: "Business accommodation in",
      },
      fallbackTitle: {
        label: "Fallback page title",
        help: "Used when the node's SEO Page title is empty.",
        value: "{node} | ACOSA",
      },
      heroButton: {
        label: "Top: button",
        help: "",
        value: "View Accommodation",
      },
      navAccommodation: {
        label: "Page menu: accommodation",
        help: "The menu that sticks to the top of the page.",
        value: "Accommodation",
      },
      navLocation: {
        label: "Page menu: location",
        help: "",
        value: "Business location & assistance",
      },
      propertiesHeading: {
        label: "Properties heading",
        help: "{node} is the node name.",
        value: "Find your stay in {node}.",
      },
      noPropertiesHeading: {
        label: "No properties: heading",
        help: "Shown when the node has no published properties.",
        value: "Our first ACOSA properties are coming soon.",
      },
      noPropertiesText: {
        label: "No properties: text",
        help: "",
        value:
          "Need accommodation in {node} now? ACOSA can help you explore suitable options.",
        multiline: true,
      },
      workingHeading: {
        label: "Location part: heading",
        help: "",
        value: "Working in {node}?",
      },
      googleMapsLink: {
        label: "Location part: Google Maps link",
        help: "",
        value: "View on Google Maps",
      },
      highlightsHeading: {
        label: "Highlights heading",
        help: "",
        value: "Why travellers choose {node}",
      },
      nearbyHeading: {
        label: "Nearby convenience heading",
        help: "",
        value: "Nearby convenience",
      },
      helpHeading: {
        label: "Help: heading",
        help: "",
        value: "Need assistance?",
      },
      helpText: {
        label: "Help: text",
        help: "",
        value:
          "Tell ACOSA where you need to be and what matters for your stay.",
        multiline: true,
      },
      helpButton: {
        label: "Help: button",
        help: "",
        value: "Message ACOSA",
      },
      fallbackDescription: {
        label: "Fallback page description",
        help: "Used for Google when the node's Meta description is empty. {province} is the province.",
        value: "Vetted business accommodation in {node}, {province}.",
      },
    },
  },
  provincePage: {
    label: "Province pages",
    fields: {
      pageTitle: {
        label: "Page title",
        help: "The title in the browser tab and Google. {province} is the province name.",
        value: "Business Accommodation in {province} | ACOSA",
      },
      pageDescription: {
        label: "Page description",
        help: "For Google.",
        value: "Business accommodation in {province}.",
      },
      eyebrow: {
        label: "Small heading",
        help: "Above the province name.",
        value: "Business nodes",
      },
      nodeCountOne: {
        label: "Count line: one node",
        help: "Under the province name. {count} is the number.",
        value: "{count} business node",
      },
      nodeCountMany: {
        label: "Count line: more than one node",
        help: "",
        value: "{count} business nodes",
      },
      propertyCountOne: {
        label: "Count line: one property",
        help: "",
        value: "{count} property",
      },
      propertyCountMany: {
        label: "Count line: more than one property",
        help: "",
        value: "{count} properties",
      },
      navNodes: {
        label: "Page menu: nodes",
        help: "",
        value: "Business nodes",
      },
      navProperties: {
        label: "Page menu: properties",
        help: "",
        value: "Properties",
      },
      propertiesHeading: {
        label: "Properties heading",
        help: "",
        value: "Properties in {province}",
      },
      noListings: {
        label: "No listings message",
        help: "",
        value: "No listings in {province} yet.",
      },
      backLink: {
        label: "Back link",
        help: "",
        value: "Back to Business Nodes",
      },
    },
  },
  homePage: {
    label: "Home page",
    fields: {
      fallbackTitle: {
        label: "Fallback page title",
        help: "Used when the SEO Page title box is empty.",
        value: "ACOSA | Vetted Business Accommodation in South Africa",
      },
      heroPhoto: {
        label: "Photo description: top photo",
        help: "Read by screen readers and Google. Describe the photo in one sentence.",
        value:
          "An ACOSA host welcoming a business traveller at an independent guesthouse",
      },
      businessTravelPhoto: {
        label: "Photo description: Business travel, main photo",
        help: "",
        value: "A business traveller working at the desk of a guesthouse room",
      },
      businessTravelSecondPhoto: {
        label: "Photo description: Business travel, second photo",
        help: "",
        value:
          "A business traveller unpacking his clothes in a guesthouse room",
      },
      corporatePhoto: {
        label: "Photo description: Corporate bookers, main photo",
        help: "",
        value:
          "A corporate booker reviewing accommodation options for a colleague",
      },
      corporateSecondPhoto: {
        label: "Photo description: Corporate bookers, second photo",
        help: "",
        value:
          "Business travellers walking through a sunlit office atrium with luggage",
      },
      ownersPhoto: {
        label: "Photo description: Property owners photo",
        help: "",
        value:
          "An independent accommodation host sharing a local guide with a guest",
      },
      closingPhoto: {
        label: "Photo description: closing photo",
        help: "",
        value:
          "A traveller relaxing on the patio of her guesthouse after a business day",
      },
    },
  },
  whyAcosaPage: {
    label: "Why ACOSA page",
    fields: {
      fallbackTitle: {
        label: "Fallback page title",
        help: "Used when the SEO Page title box is empty.",
        value: "Why ACOSA",
      },
      fallbackDescription: {
        label: "Fallback page description",
        help: "Used when the SEO Meta description box is empty.",
        value:
          "How ACOSA vets every property, and what ACOSA Approved means for business travellers.",
        multiline: true,
      },
      navExperience: {
        label: "Page menu: experience",
        help: "The menu that sticks to the top of the page.",
        value: "Our experience",
      },
      navCuration: {
        label: "Page menu: curation",
        help: "",
        value: "How we curate",
      },
      navApproved: {
        label: "Page menu: ACOSA Approved",
        help: "",
        value: "ACOSA Approved",
      },
      navOutcome: {
        label: "Page menu: last part",
        help: "",
        value: "Explore ACOSA",
      },
      heroPhoto: {
        label: "Photo description: top photo",
        help: "Read by screen readers and Google.",
        value: "A guest preparing breakfast in a welcoming guesthouse",
      },
      experiencePhoto: {
        label: "Photo description: Experience photo",
        help: "",
        value: "A hospitality professional standing in a sunlit garden",
      },
      curationPhoto: {
        label: "Photo description: Curation photo",
        help: "",
        value: "A couple reviewing accommodation information together",
      },
      approvedPhoto: {
        label: "Photo description: ACOSA Approved photo",
        help: "",
        value: "A peaceful garden courtyard at a curated guesthouse",
      },
      outcomePhoto: {
        label: "Photo description: closing photo",
        help: "",
        value:
          "A traveller relaxing at her guesthouse at the end of a work day",
      },
    },
  },
  forCompaniesPage: {
    label: "For Companies page",
    fields: {
      fallbackTitle: {
        label: "Fallback page title",
        help: "Used when the SEO Page title box is empty.",
        value: "For Companies | ACOSA",
      },
      fallbackDescription: {
        label: "Fallback page description",
        help: "Used when the SEO Meta description box is empty.",
        value:
          "Corporate accommodation solutions for teams travelling across South Africa.",
        multiline: true,
      },
      heroPhoto: {
        label: "Photo description: top photo",
        help: "Read by screen readers and Google.",
        value:
          "A corporate booker arranging business accommodation for a colleague",
      },
      whoWeHelpPhoto: {
        label: "Photo description: Who We Help photo",
        help: "",
        value: "Two colleagues reviewing plans together at a laptop",
      },
      teamsPhoto: {
        label: "Photo description: Teams & Projects photo",
        help: "",
        value: "A project team arriving at their business accommodation",
      },
      closingPhoto: {
        label: "Photo description: closing photo",
        help: "",
        value: "Business travellers walking through a sunlit corporate lobby",
      },
    },
  },
  listYourPropertyPage: {
    label: "List Your Property page",
    fields: {
      fallbackTitle: {
        label: "Fallback page title",
        help: "Used when the SEO Page title box is empty.",
        value: "List Your Property | ACOSA",
      },
      fallbackDescription: {
        label: "Fallback page description",
        help: "Used when the SEO Meta description box is empty.",
        value:
          "Apply to list your property with ACOSA and reach vetted business travellers.",
        multiline: true,
      },
      goodToKnow: {
        label: "Promotional Visibility: note heading",
        help: "The small heading above the note.",
        value: "Good to know",
      },
      partnerOffer: {
        label: "Pricing: partner label",
        help: "The label on the monthly partner plan.",
        value: "Partner offer",
      },
      perMonth: {
        label: "Pricing: monthly amount",
        help: "{amount} is the yearly price divided by 12.",
        value: "Works out to {amount} a month.",
      },
      refreshHeading: {
        label: "Listing Updates: list heading",
        help: "",
        value: "A refresh can include",
      },
      applicationNote: {
        label: "How to Join: note under the button",
        help: "",
        value:
          "We'll email you the official application form and explain the next steps.",
        multiline: true,
      },
      heroPhoto: {
        label: "Photo description: top photo",
        help: "Read by screen readers and Google.",
        value:
          "An independent accommodation host welcoming a business traveller",
      },
      whoWeWorkWithPhoto: {
        label: "Photo description: Who We Work With, main photo",
        help: "",
        value: "An independent accommodation owner preparing her guesthouse",
      },
      whoWeWorkWithSecondPhoto: {
        label: "Photo description: Who We Work With, second photo",
        help: "",
        value:
          "A relaxed guest lounge opening onto a terrace with mountain views",
      },
      valuePhoto: {
        label: "Photo description: Listing Value photo",
        help: "",
        value: "A property owner reviewing his ACOSA listing",
      },
      curationPhoto: {
        label: "Photo description: Curation, main photo",
        help: "",
        value: "A business traveller unpacking in a guesthouse room",
      },
      curationSecondPhoto: {
        label: "Photo description: Curation, second photo",
        help: "",
        value: "A professional hospitality team preparing a property",
      },
      updatesPhoto: {
        label: "Photo description: Listing Updates, main photo",
        help: "",
        value: "A guesthouse room prepared for guests",
      },
      updatesSecondPhoto: {
        label: "Photo description: Listing Updates, second photo",
        help: "",
        value: "A welcoming property entrance with an open front door",
      },
      joinPhoto: {
        label: "Photo description: How to Join photo",
        help: "",
        value: "A host welcoming a returning business guest",
      },
    },
  },
  otherPages: {
    label: "Business Nodes and Contact pages",
    fields: {
      nodesHeroPhoto: {
        label: "Business Nodes: top photo description",
        help: "Read by screen readers and Google.",
        value: "A business traveller arriving at curated accommodation",
      },
      nodesClosingPhoto: {
        label: "Business Nodes: closing photo description",
        help: "",
        value: "Business colleagues arriving for a project stay",
      },
      contactFallbackTitle: {
        label: "Contact: fallback page title",
        help: "Used when the SEO Page title box is empty.",
        value: "Contact ACOSA",
      },
      contactFallbackDescription: {
        label: "Contact: fallback page description",
        help: "Used when the SEO Meta description box is empty.",
        value:
          "Get in touch with ACOSA about business accommodation in South Africa.",
        multiline: true,
      },
    },
  },
  screenReader: {
    label: "Screen reader labels (never shown on screen)",
    fields: {
      homeLink: {
        label: "Logo link",
        help: "Read aloud for the logo link at the top of every page.",
        value: "ACOSA home",
      },
      mainMenu: {
        label: "Main menu name",
        help: "",
        value: "Main",
      },
      mobileMenu: {
        label: "Phone menu name",
        help: "",
        value: "Mobile",
      },
      openMenu: {
        label: "Phone menu button",
        help: "",
        value: "Open menu",
      },
      openMenuNamed: {
        label: "Drop-down menu button",
        help: "{menu} is the menu item's name.",
        value: "Open {menu} menu",
      },
      scrollTop: {
        label: "Back-to-top button",
        help: "",
        value: "Scroll back to top",
      },
      onThisPage: {
        label: "Page menu name",
        help: "The menu that sticks to the top of long pages.",
        value: "On this page",
      },
      breadcrumb: {
        label: "Breadcrumb name",
        help: "The small path above the photos on property pages.",
        value: "Breadcrumb",
      },
      searchForm: {
        label: "Search form name",
        help: "",
        value: "Search properties",
      },
      cardEssentials: {
        label: "Essentials on cards",
        help: "",
        value: "Business essentials",
      },
      essentialsList: {
        label: "Essentials list",
        help: "On the home page and property pages.",
        value: "Business traveller essentials",
      },
      nodeList: {
        label: "Business node list",
        help: "On the Business Nodes page.",
        value: "Business nodes",
      },
      mapGroup: {
        label: "South Africa map",
        help: "{region} is the region name.",
        value: "South Africa map highlighting {region} business nodes",
      },
      photosTitle: {
        label: "Photo viewer name",
        help: "{property} is the property name.",
        value: "{property} photographs",
      },
      photosTitleFallback: {
        label: "Photo viewer name without a property name",
        help: "",
        value: "Property photographs",
      },
      photosHelp: {
        label: "Photo viewer help",
        help: "",
        value: "Use the arrow buttons to move between photographs.",
      },
      viewPhoto: {
        label: "Photo button",
        help: "{number} is the photo number, {total} the number of photos and {description} its Alt text.",
        value: "View photo {number} of {total}: {description}",
      },
      previousPhoto: {
        label: "Previous photo button",
        help: "",
        value: "Previous slide",
      },
      nextPhoto: {
        label: "Next photo button",
        help: "",
        value: "Next slide",
      },
      rating: {
        label: "Review stars",
        help: "{rating} is the star rating.",
        value: "Rated {rating} out of 5",
      },
    },
  },
} satisfies Record<
  string,
  { label: string; fields: Record<string, WordingField> }
>;

export type WordingGroup = keyof typeof WORDING;
export type Wording = {
  [G in WordingGroup]: { [F in keyof (typeof WORDING)[G]["fields"]]: string };
};

/** Replace {name} placeholders, e.g. fill("Enquire with {property}", { property: "X" }). */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? values[key] : match,
  );
}

/** Every group with its original wording, for when nothing has been loaded. */
export const WORDING_DEFAULTS = Object.fromEntries(
  Object.entries(WORDING).map(([group, { fields }]) => [
    group,
    Object.fromEntries(
      Object.entries(fields).map(([key, field]) => [key, field.value]),
    ),
  ]),
) as Wording;
