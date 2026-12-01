import { config, fields, collection, singleton } from "@keystatic/core";
import {
  block,
  type ContentComponent,
} from "@keystatic/core/content-components";
import { PROVINCE_OPTIONS } from "./src/lib/provinces";
import { WORDING, type WordingField } from "./src/lib/wording-defaults";

// ---------------------------------------------------------------------------
// Shared field helpers
// ---------------------------------------------------------------------------

const seoFields = fields.object(
  {
    title: fields.text({
      label: "Page title",
      description:
        "Overrides the browser tab title. Keep it short and specific.",
    }),
    description: fields.text({
      label: "Meta description",
      description:
        "Used in search results and social previews. Aim for 120–160 characters.",
      multiline: true,
    }),
    ogImage: fields.image({
      label: "Social share image",
      description:
        "Recommended size: 1200×630. This is used for link previews when shared online.",
      directory: "src/assets/images/og",
      publicPath: "../../assets/images/og/",
    }),
  },
  { label: "SEO" },
);

const ctaFields = (label: string) =>
  fields.object(
    {
      label: fields.text({
        label: "Button text",
        description: "Visible text shown to visitors.",
        validation: { isRequired: true },
      }),
      link: fields.text({
        label: "Destination",
        description:
          "Use a page path such as /contact, /business-nodes, or a special value like email or whatsapp.",
        validation: { isRequired: true },
      }),
    },
    { label },
  );

// A simple reusable "tag" collection factory: label + slug (+ optional icon).
const tagCollection = (label: string, path: string) =>
  collection({
    label,
    slugField: "name",
    path: `src/content/${path}/*`,
    schema: {
      name: fields.slug({
        name: { label: "Name", validation: { isRequired: true } },
      }),
      icon: fields.text({
        label: "Icon",
        description:
          'Optional lucide icon name, e.g. "wifi", "car", "coffee". See lucide.dev/icons',
      }),
    },
  });

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

// Terms & Conditions and Privacy Policy pages share these boxes.
function legalPageFields(components: Record<string, ContentComponent>) {
  return {
    heading: fields.text({
      label: "Page heading",
      validation: { isRequired: true },
    }),
    dates: fields.text({
      label: "Dates line",
      description:
        "The small line under the heading, for example the effective and last-updated dates.",
    }),
    seo: fields.object(
      {
        title: fields.text({
          label: "Page title",
          description: "The title in the browser tab and in Google.",
        }),
        description: fields.text({
          label: "Meta description",
          multiline: true,
          description: "The text under the title in Google and link previews.",
        }),
      },
      { label: "SEO" },
    ),
    body: fields.markdoc({
      label: "Page text",
      description:
        "Use Heading 2 for each numbered part, and Heading 3 for smaller headings inside a part.",
      options: { image: false },
      components,
    }),
  };
}

export default config({
  storage: {
    kind: "cloud",
  },
  cloud: {
    project: "acosa/acosa",
  },

  ui: {
    brand: { name: "ACOSA" },
    navigation: {
      Content: ["properties", "businessNodes", "testimonials"],
      Tags: ["essentials", "facilities", "nearbyConvenience", "perfectFor"],
      Pages: [
        "home",
        "whyAcosa",
        "forCompanies",
        "listYourProperty",
        "contact",
        "termsPage",
        "privacyPage",
      ],
      Settings: ["siteSettings", "wording"],
    },
  },

  collections: {
    // -----------------------------------------------------------------------
    // Properties
    // -----------------------------------------------------------------------
    properties: collection({
      label: "Properties",
      slugField: "name",
      path: "src/content/properties/*",
      entryLayout: "form",
      format: { contentField: "longDescription" },
      schema: {
        name: fields.slug({
          name: { label: "Property name", validation: { isRequired: true } },
          slug: {
            label: "URL slug",
            description:
              "Automatically generated from the property name. Avoid changing this after the listing goes live, or links may break.",
          },
        }),
        published: fields.checkbox({
          label: "Published live",
          description:
            "Turn this on only when the listing is complete, has a hero image, and is ready to be shown publicly.",
          defaultValue: false,
        }),
        featured: fields.checkbox({
          label: "Feature on homepage",
          description:
            "Highlights this property in the homepage featured section. Keep this limited to the strongest listings.",
          defaultValue: false,
        }),
        acosaApproved: fields.object(
          {
            approved: fields.checkbox({
              label: "ACOSA Approved",
              description:
                "Tick only after the property has completed the ACOSA vetting assessment. This shows the ACOSA Approved badge on all cards and the property page.",
              defaultValue: false,
            }),
            score: fields.integer({
              label: "Approval Score (%)",
              description:
                "Overall score from the vetting assessment, 0–100. Only shown on the property page when ACOSA Approved is ticked. Leave at 0 if not yet assessed.",
              validation: { min: 0, max: 100 },
            }),
          },
          { label: "ACOSA Approved" },
        ),
        province: fields.select({
          label: "Province",
          description:
            "The province where the property is based. This also helps with location filtering and page routing.",
          options: PROVINCE_OPTIONS,
          defaultValue: "gauteng",
        }),
        businessNode: fields.relationship({
          label: "Business node",
          description:
            "The commercial area this property belongs to. Create the node first if it is missing from the Business Nodes collection.",
          collection: "businessNodes",
          validation: { isRequired: true },
        }),
        propertyType: fields.select({
          label: "Property type",
          description:
            "This is shown on cards and used for filtering in the directory.",
          options: [
            { label: "Guesthouse", value: "guesthouse" },
            { label: "Boutique Hotel", value: "boutique-hotel" },
            { label: "Executive Stay", value: "executive-stay" },
            { label: "Serviced Apartment", value: "serviced-apartment" },
          ],
          defaultValue: "guesthouse",
        }),
        heroImage: fields.image({
          label: "Main hero image",
          description:
            "Primary image for the property card and property page. Use a landscape image at around 1600×900px or larger.",
          directory: "src/assets/images/properties",
          publicPath: "../../assets/images/properties/",
          validation: { isRequired: true },
        }),
        imageAlt: fields.text({
          label: "Hero image alt text",
          description:
            "Describe the image clearly for accessibility and SEO. Example: 'Reception area of Menlyn Boutique Hotel in Pretoria.'",
        }),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/properties",
              publicPath: "../../assets/images/properties/",
              validation: { isRequired: true },
            }),
            alt: fields.text({
              label: "Alt text",
              description:
                "Describe what is shown in this photo. E.g. 'Standard en-suite room with work desk at Menlyn Boutique Hotel.' Be specific — this text is read aloud by screen readers.",
            }),
          }),
          {
            label: "Gallery Images",
            description:
              "Additional photos shown in the image carousel on the property page. Add in order: rooms first, then facilities, then location. Minimum 3 recommended, maximum 20.",
            itemLabel: (props) => props.fields.alt.value || "Image",
          },
        ),
        shortDescription: fields.text({
          label: "Short summary",
          description:
            "One or two sentences for cards and search results. Highlight the key benefit and location context.",
          multiline: true,
          validation: { isRequired: true },
        }),
        longDescription: fields.markdoc({
          label: "Full property description",
          description:
            "This appears on the full property page. Include room type, guest experience, business usefulness, and any ACOSA Approved details.",
          options: {
            image: {
              directory: "src/assets/images/properties",
              publicPath: "../../assets/images/properties/",
            },
          },
        }),
        essentials: fields.array(
          fields.relationship({
            label: "Business Traveller Essential",
            collection: "essentials",
            validation: { isRequired: true },
          }),
          {
            label: "Business Traveller Essentials",
            description:
              "Select every Business Traveller Essential this property genuinely offers. Only tick what is reliably available — these are verified claims shown prominently to guests.",
            itemLabel: (props) => props.value ?? "Select…",
          },
        ),
        facilities: fields.array(
          fields.relationship({
            label: "Facility",
            collection: "facilities",
            validation: { isRequired: true },
          }),
          {
            label: "Facilities",
            description:
              "Select all in-room and on-site facilities available at this property. Be comprehensive — guests use this to compare options.",
            itemLabel: (props) => props.value ?? "Select…",
          },
        ),
        nearbyConvenience: fields.array(
          fields.relationship({
            label: "Nearby Convenience",
            collection: "nearbyConvenience",
            validation: { isRequired: true },
          }),
          {
            label: "Nearby Convenience",
            description:
              "Select nearby conveniences within walking distance or a short drive. Helps business travellers plan their stay.",
            itemLabel: (props) => props.value ?? "Select…",
          },
        ),
        perfectFor: fields.array(
          fields.relationship({
            label: "Perfect For",
            collection: "perfectFor",
            validation: { isRequired: true },
          }),
          {
            label: "Perfect For",
            description:
              "Select the traveller types and stay scenarios this property suits best. Used for filtering and card context.",
            itemLabel: (props) => props.value ?? "Select…",
          },
        ),
        contact: fields.object(
          {
            contactName: fields.text({
              label: "Contact Person",
              description:
                "Full name of the main contact person at the property. This is who ACOSA will contact for operational matters.",
            }),
            email: fields.text({
              label: "Email Address",
              description:
                "Email address for the property contact. Enquiry reply-to emails are sent here.",
            }),
            phone: fields.text({
              label: "Phone Number",
              description:
                "Primary phone number including country code. E.g. +27 12 345 6789. Shown on the property page.",
            }),
            whatsapp: fields.text({
              label: "WhatsApp Number",
              description:
                "WhatsApp number in international format without spaces or +. E.g. 27721234567. This powers the WhatsApp enquiry button on the property page. Required.",
              validation: { isRequired: true },
            }),
            website: fields.url({
              label: "Website",
              description:
                "The property's own website URL. Shown as a direct link on the property page. Leave empty if they don't have one.",
            }),
          },
          { label: "Contact Details" },
        ),
        location: fields.object(
          {
            address: fields.text({
              label: "Street Address",
              description:
                "Full street address. E.g. '15 Aramist Avenue, Menlyn, Pretoria, 0181'. Shown on the property page below the map link.",
              multiline: true,
            }),
            mapUrl: fields.url({
              label: "Google Maps Link",
              description:
                "Google Maps share link for this property's exact location. In Google Maps: click Share → Copy link. Paste the full URL here.",
            }),
          },
          { label: "Location" },
        ),
        seo: seoFields,
      },
    }),

    // -----------------------------------------------------------------------
    // Business Nodes
    // -----------------------------------------------------------------------
    businessNodes: collection({
      label: "Business Nodes",
      slugField: "name",
      path: "src/content/business-nodes/*",
      entryLayout: "form",
      format: { contentField: "description" },
      schema: {
        name: fields.slug({
          name: { label: "Node Name", validation: { isRequired: true } },
          slug: {
            label: "Slug",
            description:
              "URL-safe identifier. Auto-generated from the node name. DO NOT change after the node goes live — all property links that reference this node will break.",
          },
        }),
        published: fields.checkbox({
          label: "Published",
          description:
            "Tick to make this node visible on the site and in search. Leave unticked while setting up. Only publish when the node has a hero image, description, and at least one published property.",
          defaultValue: false,
        }),
        featured: fields.checkbox({
          label: "Popular Business Node",
          description:
            "Shown in the Popular Business Nodes section on the homepage and badged as 'Popular' in search results. Limit to 4–6 nodes.",
          defaultValue: false,
        }),
        province: fields.select({
          label: "Province",
          options: PROVINCE_OPTIONS,
          defaultValue: "gauteng",
        }),
        city: fields.text({
          label: "City",
          description:
            "The city or suburb displayed on node cards beneath the node name. Keep short — one or two words. E.g. 'Johannesburg', 'Pretoria', 'Cape Town', 'Durban'.",
        }),
        heroImage: fields.image({
          label: "Hero Image",
          description:
            "Main image shown on node cards and at the top of the node page. Use a photo that represents the district — skyline, landmark, or key building. Upload landscape at 1600×900px minimum. Required.",
          directory: "src/assets/images/nodes",
          publicPath: "../../assets/images/nodes/",
          validation: { isRequired: true },
        }),
        imageAlt: fields.text({
          label: "Hero Image Alt Text",
          description:
            "Describe the hero image in one sentence. E.g. 'Sandton skyline at dusk with office towers and the Gautrain bridge.' Required for accessibility and SEO.",
        }),
        description: fields.markdoc({
          label: "Description",
          description:
            "Full description of the business node shown on the node page. Cover: what the district is known for, who works there, key corporate tenants or landmarks, transport links, and why it attracts business travellers. Aim for 100–200 words.",
          options: {
            image: {
              directory: "src/assets/images/nodes",
              publicPath: "../../assets/images/nodes/",
            },
          },
        }),
        businessHighlights: fields.array(
          fields.object({
            title: fields.text({
              label: "Highlight",
              description:
                "Short label for this highlight. Keep under 30 characters. E.g. 'Gautrain access', 'Menlyn Maine precinct'.",
              validation: { isRequired: true },
            }),
            detail: fields.text({
              label: "Detail",
              description:
                "One or two sentences expanding on the highlight title. Concrete and factual. E.g. 'Hatfield station is a 12-minute drive, with a direct link to OR Tambo airport.'",
              multiline: true,
            }),
          }),
          {
            label: "Business Highlights",
            description:
              "Key facts about this node shown as highlight cards on the node page. Add 2–4 items. Each should be a concrete, useful fact — not marketing language. E.g. 'Gautrain station', 'JSE offices', 'N1 highway access'.",
            itemLabel: (props) => props.fields.title.value || "Highlight",
          },
        ),
        mapUrl: fields.url({
          label: "Google Maps Link",
          description:
            "Google Maps share link for the centre of this node/district. In Google Maps: navigate to the area, click Share → Copy link.",
        }),
        showNearby: fields.checkbox({
          label: "Show Nearby Convenience",
          description:
            "Shows the Nearby convenience labels of this node's properties on the node page. Untick to hide them.",
          defaultValue: true,
        }),
        mapPin: fields.text({
          label: "Map pin",
          description:
            "Where this node's pin sits on the website maps. In Google Maps on a computer, right-click the centre of the area, then click the numbers at the top of the menu to copy them, and paste them here. Example: -26.1076, 28.0567. Leave empty for no pin.",
        }),
        seo: seoFields,
      },
    }),

    // -----------------------------------------------------------------------
    // Testimonials
    // -----------------------------------------------------------------------
    testimonials: collection({
      label: "Testimonials",
      slugField: "reviewer",
      path: "src/content/testimonials/*",
      schema: {
        reviewer: fields.slug({
          name: {
            label: "Reviewer Name",
            description:
              "Full name of the reviewer as it will appear publicly on the site. E.g. 'Michael D.' or 'Sarah van der Merwe'.",
            validation: { isRequired: true },
          },
        }),
        review: fields.text({
          label: "Review",
          description:
            "The full review text. Paste verbatim — do not edit the reviewer's words. Aim for reviews that mention specific features (parking, WiFi, location) rather than generic praise.",
          multiline: true,
          validation: { isRequired: true },
        }),
        rating: fields.integer({
          label: "Rating",
          description:
            "Star rating from 1 to 5 given by the reviewer. Set to 0 to hide the stars and show only the review text.",
          defaultValue: 0,
          validation: { min: 0, max: 5 },
        }),
        property: fields.relationship({
          label: "Property",
          description:
            "The property this review is about. Leave empty for a general ACOSA platform testimonial.",
          collection: "properties",
        }),
        reviewType: fields.select({
          label: "Review Type",
          options: [
            { label: "Corporate Traveller", value: "corporate-traveller" },
            {
              label: "Booking Decision Maker",
              value: "booking-decision-maker",
            },
            { label: "Property Owner", value: "property-owner" },
          ],
          defaultValue: "corporate-traveller",
        }),
        published: fields.checkbox({
          label: "Published",
          description:
            "Tick to show this testimonial on the site. Review the text before publishing — once live it appears on the property page.",
          defaultValue: false,
        }),
      },
    }),

    // -----------------------------------------------------------------------
    // Tag taxonomies (reusable across properties)
    // -----------------------------------------------------------------------
    essentials: tagCollection(
      "Business Traveller Essentials",
      "tags/essentials",
    ),
    facilities: tagCollection("Facilities", "tags/facilities"),
    nearbyConvenience: tagCollection(
      "Nearby Convenience",
      "tags/nearby-convenience",
    ),
    perfectFor: tagCollection("Perfect For", "tags/perfect-for"),
  },

  // ---------------------------------------------------------------------------
  // Editable pages (singletons)
  // ---------------------------------------------------------------------------
  singletons: {
    home: singleton({
      label: "Home Page",
      path: "src/content/pages/home",
      entryLayout: "form",
      schema: {
        hero: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({ label: "Body", multiline: true }),
            image: fields.image({
              label: "Hero Image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            overlayOpacity: fields.integer({
              label: "Overlay Opacity (%)",
              description:
                "Darkness of the overlay on top of the hero image, 0 (none) to 100 (solid). Keeps the heading readable over busy photos.",
              defaultValue: 50,
              validation: { min: 0, max: 100 },
            }),
            primaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Secondary CTA" },
            ),
          },
          { label: "Hero" },
        ),
        founderStrip: fields.object(
          {
            heading: fields.text({ label: "Heading" }),
            body: fields.text({ label: "Body", multiline: true }),
            image: fields.image({
              label: "Founder photo",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
          },
          { label: "Founder trust strip" },
        ),
        whyAcosaPreview: fields.object(
          {
            heading: fields.text({ label: "Heading" }),
            body: fields.text({ label: "Body", multiline: true }),
          },
          { label: "Why ACOSA Preview" },
        ),
        ownerCta: fields.object(
          {
            heading: fields.text({ label: "Heading" }),
            body: fields.text({ label: "Body", multiline: true }),
            buttonLabel: fields.text({
              label: "Primary button label",
              description:
                "Main call-to-action button text for property owners.",
            }),
            secondButtonLabel: fields.text({
              label: "Secondary button label",
              description: "Optional second button. Leave blank to hide it.",
            }),
          },
          { label: "Property owner CTA" },
        ),
        businessTravelSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            secondaryImage: fields.image({
              label: "Secondary image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            essentials: fields.array(
              fields.relationship({
                label: "Essential",
                collection: "essentials",
                validation: { isRequired: true },
              }),
              {
                label: "Essentials shown",
                description:
                  "The Business Traveller Essentials shown as icons in this part of the home page, in this order.",
                itemLabel: (props) => props.value ?? "Essential",
              },
            ),
            cta: ctaFields("CTA"),
          },
          { label: "Business travel" },
        ),
        businessNodesSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            backgroundImage: fields.image({
              label: "Section background image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            cta: ctaFields("CTA"),
          },
          { label: "Business nodes" },
        ),
        featuredPropertiesSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
          },
          { label: "Featured properties" },
        ),
        corporateBookersSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            secondaryImage: fields.image({
              label: "Secondary image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            primaryCta: ctaFields("Primary CTA"),
            secondaryCta: ctaFields("Secondary CTA"),
          },
          { label: "Corporate bookers" },
        ),
        humanAssistanceSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Section image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            cta: ctaFields("CTA"),
          },
          { label: "Human assistance" },
        ),
        propertyOwnersSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            primaryCta: ctaFields("Primary CTA"),
            secondaryCta: ctaFields("Secondary CTA"),
          },
          { label: "Property owners" },
        ),
        closingSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/pages/home",
              publicPath: "../../assets/images/pages/home/",
            }),
            cta: ctaFields("CTA"),
          },
          { label: "Closing section" },
        ),
        seo: seoFields,
      },
    }),

    whyAcosa: singleton({
      label: "Why ACOSA Page",
      path: "src/content/pages/why-acosa",
      entryLayout: "form",
      schema: {
        hero: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Hero Image",
              directory: "src/assets/images/pages/why-acosa",
              publicPath: "../../assets/images/pages/why-acosa/",
            }),
            cta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "CTA" },
            ),
          },
          { label: "Hero" },
        ),
        experienceSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Experience image",
              directory: "src/assets/images/pages/why-acosa",
              publicPath: "../../assets/images/pages/why-acosa/",
            }),
          },
          { label: "Experience" },
        ),
        curationSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Curation Image",
              directory: "src/assets/images/pages/why-acosa",
              publicPath: "../../assets/images/pages/why-acosa/",
            }),
            factorsInclude: fields.array(
              fields.text({
                label: "Factor",
                validation: { isRequired: true },
              }),
              {
                label: "Assessment Factors",
                itemLabel: (props) => props.value || "Factor",
              },
            ),
            highlightStatement: fields.text({ label: "Highlight Statement" }),
            note: fields.text({ label: "Note", multiline: true }),
          },
          { label: "Curation" },
        ),
        approvedSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Approved image",
              directory: "src/assets/images/pages/why-acosa",
              publicPath: "../../assets/images/pages/why-acosa/",
            }),
            cta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "CTA" },
            ),
          },
          { label: "ACOSA Approved" },
        ),
        outcomeSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Outcome Image",
              directory: "src/assets/images/pages/why-acosa",
              publicPath: "../../assets/images/pages/why-acosa/",
            }),
            cta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "CTA" },
            ),
          },
          { label: "Outcome" },
        ),
        seo: seoFields,
      },
    }),

    forCompanies: singleton({
      label: "For Companies Page",
      path: "src/content/pages/for-companies",
      entryLayout: "form",
      schema: {
        hero: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Hero Image",
              directory: "src/assets/images/pages/for-companies",
              publicPath: "../../assets/images/pages/for-companies/",
            }),
            primaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Secondary CTA" },
            ),
          },
          { label: "Hero" },
        ),
        whoWeHelpSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              validation: { isRequired: true },
            }),
            backgroundImage: fields.image({
              label: "Section background image",
              directory: "src/assets/images/pages/for-companies",
              publicPath: "../../assets/images/pages/for-companies/",
            }),
            roles: fields.array(
              fields.text({ label: "Role", validation: { isRequired: true } }),
              {
                label: "Who We Help",
                itemLabel: (props) => props.value || "Role",
              },
            ),
          },
          { label: "Who We Help" },
        ),
        howAcosaHelpsSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            backgroundImage: fields.image({
              label: "Section background image",
              directory: "src/assets/images/pages/for-companies",
              publicPath: "../../assets/images/pages/for-companies/",
            }),
            features: fields.array(
              fields.object({
                title: fields.text({
                  label: "Title",
                  validation: { isRequired: true },
                }),
                body: fields.text({
                  label: "Body",
                  multiline: true,
                  validation: { isRequired: true },
                }),
              }),
              {
                label: "How ACOSA Helps",
                itemLabel: (props) => props.fields.title.value || "Feature",
              },
            ),
          },
          { label: "How ACOSA Helps" },
        ),
        teamsAndProjectsSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Team Stay Image",
              directory: "src/assets/images/pages/for-companies",
              publicPath: "../../assets/images/pages/for-companies/",
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            requirementsList: fields.array(
              fields.text({
                label: "Requirement",
                validation: { isRequired: true },
              }),
              {
                label: "Requirements",
                itemLabel: (props) => props.value || "Requirement",
              },
            ),
            primaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Secondary CTA" },
            ),
          },
          { label: "Teams & Projects" },
        ),
        finalCta: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Closing image",
              directory: "src/assets/images/pages/for-companies",
              publicPath: "../../assets/images/pages/for-companies/",
            }),
            primaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Secondary CTA" },
            ),
          },
          { label: "Final CTA" },
        ),
        seo: seoFields,
      },
    }),

    contact: singleton({
      label: "Contact Page",
      path: "src/content/pages/contact",
      entryLayout: "form",
      schema: {
        hero: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Hero Image",
              directory: "src/assets/images/pages/contact",
              publicPath: "../../assets/images/pages/contact/",
            }),
          },
          { label: "Hero" },
        ),
        contactRoutes: fields.array(
          fields.object({
            number: fields.text({
              label: "Number",
              validation: { isRequired: true },
            }),
            title: fields.text({
              label: "Title",
              validation: { isRequired: true },
            }),
            description: fields.text({
              label: "Description",
              validation: { isRequired: true },
            }),
            details: fields.array(
              fields.text({
                label: "Detail",
                validation: { isRequired: true },
              }),
              {
                label: "Details to include",
                itemLabel: (props) => props.value || "Detail",
              },
            ),
            note: fields.text({ label: "Note", multiline: true }),
            learnMoreLabel: fields.text({ label: "Learn more label" }),
            learnMoreLink: fields.text({ label: "Learn more link" }),
            cta: fields.object(
              {
                label: fields.text({ label: "Label" }),
                link: fields.text({ label: "Link" }),
                prefilledMessage: fields.text({ label: "WhatsApp Message" }),
                subject: fields.text({ label: "Email Subject" }),
              },
              { label: "CTA" },
            ),
            primaryCta: fields.object(
              {
                label: fields.text({ label: "Label" }),
                link: fields.text({ label: "Link" }),
                prefilledMessage: fields.text({ label: "WhatsApp Message" }),
                subject: fields.text({ label: "Email Subject" }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({ label: "Label" }),
                link: fields.text({ label: "Link" }),
                prefilledMessage: fields.text({ label: "WhatsApp Message" }),
              },
              { label: "Secondary CTA" },
            ),
          }),
          {
            label: "Contact Routes",
            itemLabel: (props) => props.fields.title.value || "Route",
          },
        ),
        footer: fields.object(
          {
            business: fields.object(
              {
                heading: fields.text({
                  label: "Heading",
                  validation: { isRequired: true },
                }),
                tagline: fields.text({
                  label: "Tagline",
                  validation: { isRequired: true },
                }),
                description: fields.text({
                  label: "Description",
                  multiline: true,
                  validation: { isRequired: true },
                }),
              },
              { label: "Business" },
            ),
            sections: fields.array(
              fields.object({
                title: fields.text({
                  label: "Title",
                  validation: { isRequired: true },
                }),
                links: fields.array(
                  fields.object({
                    label: fields.text({
                      label: "Label",
                      validation: { isRequired: true },
                    }),
                    link: fields.text({
                      label: "Link",
                      validation: { isRequired: true },
                    }),
                  }),
                  {
                    label: "Links",
                    itemLabel: (props) => props.fields.label.value || "Link",
                  },
                ),
              }),
              {
                label: "Footer sections",
                itemLabel: (props) => props.fields.title.value || "Section",
              },
            ),
            legal: fields.array(
              fields.object({
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              }),
              {
                label: "Legal links",
                itemLabel: (props) => props.fields.label.value || "Legal link",
              },
            ),
            copyright: fields.text({ label: "Copyright text" }),
          },
          { label: "Footer" },
        ),
        seo: seoFields,
      },
    }),

    listYourProperty: singleton({
      label: "List Your Property Page",
      path: "src/content/pages/list-your-property",
      entryLayout: "form",
      schema: {
        hero: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Hero Image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            primaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Secondary CTA" },
            ),
          },
          { label: "Hero" },
        ),
        whoWeWorkWithSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            secondaryImage: fields.image({
              label: "Supporting image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            properties: fields.array(
              fields.text({
                label: "Property",
                validation: { isRequired: true },
              }),
              {
                label: "Who We Work With",
                itemLabel: (props) => props.value || "Property",
              },
            ),
            highlight: fields.text({ label: "Highlight" }),
            note: fields.text({ label: "Note" }),
          },
          { label: "Who We Work With" },
        ),
        valueSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            includes: fields.array(
              fields.object({
                title: fields.text({
                  label: "Title",
                  validation: { isRequired: true },
                }),
                detail: fields.text({
                  label: "Detail",
                  multiline: true,
                  validation: { isRequired: true },
                }),
              }),
              {
                label: "What's Included",
                itemLabel: (props) => props.fields.title.value || "Feature",
              },
            ),
          },
          { label: "Listing Value" },
        ),
        curationSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            image: fields.image({
              label: "Curation Image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            secondaryImage: fields.image({
              label: "Supporting Image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            criteria: fields.array(
              fields.text({
                label: "Criterion",
                validation: { isRequired: true },
              }),
              {
                label: "Assessment Criteria",
                itemLabel: (props) => props.value || "Criterion",
              },
            ),
            approvedHeading: fields.text({
              label: "Approved Heading",
              validation: { isRequired: true },
            }),
            approvedBody: fields.text({
              label: "Approved Explanation",
              multiline: true,
              validation: { isRequired: true },
            }),
            cta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "CTA" },
            ),
          },
          { label: "Curation" },
        ),
        promotionalVisibilitySection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            note: fields.text({ label: "Note", multiline: true }),
            image: fields.image({
              label: "Section Image (optional)",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            cta: fields.object(
              {
                label: fields.text({ label: "Label" }),
                link: fields.text({ label: "Link" }),
              },
              { label: "CTA" },
            ),
          },
          { label: "Promotional Visibility" },
        ),
        pricingSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            pricing: fields.array(
              fields.object({
                tier: fields.text({
                  label: "Tier",
                  validation: { isRequired: true },
                }),
                price: fields.text({
                  label: "Price",
                  validation: { isRequired: true },
                }),
                period: fields.text({
                  label: "Period",
                  validation: { isRequired: true },
                }),
                detail: fields.text({
                  label: "Detail",
                  validation: { isRequired: true },
                }),
              }),
              {
                label: "Pricing",
                itemLabel: (props) => props.fields.tier.value || "Plan",
              },
            ),
            cta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "CTA" },
            ),
          },
          { label: "Pricing" },
        ),
        listingUpdatesSection: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            refreshIncludes: fields.array(
              fields.text({
                label: "Refresh Item",
                validation: { isRequired: true },
              }),
              {
                label: "Refresh Includes",
                itemLabel: (props) => props.value || "Item",
              },
            ),
            image: fields.image({
              label: "Section Image (optional)",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            secondaryImage: fields.image({
              label: "Supporting image (optional)",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
          },
          { label: "Listing Updates" },
        ),
        howToJoinSection: fields.object(
          {
            eyebrow: fields.text({ label: "Eyebrow" }),
            image: fields.image({
              label: "How to Join Image",
              directory: "src/assets/images/pages/list-your-property",
              publicPath: "../../assets/images/pages/list-your-property/",
            }),
            steps: fields.array(
              fields.object({
                number: fields.text({
                  label: "Number",
                  validation: { isRequired: true },
                }),
                title: fields.text({
                  label: "Title",
                  validation: { isRequired: true },
                }),
                detail: fields.text({
                  label: "Detail",
                  multiline: true,
                  validation: { isRequired: true },
                }),
              }),
              {
                label: "Steps",
                itemLabel: (props) => props.fields.title.value || "Step",
              },
            ),
            cta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "CTA" },
            ),
          },
          { label: "How to Join" },
        ),
        finalCta: fields.object(
          {
            heading: fields.text({
              label: "Heading",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { isRequired: true },
            }),
            primaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Primary CTA" },
            ),
            secondaryCta: fields.object(
              {
                label: fields.text({
                  label: "Label",
                  validation: { isRequired: true },
                }),
                link: fields.text({
                  label: "Link",
                  validation: { isRequired: true },
                }),
              },
              { label: "Secondary CTA" },
            ),
          },
          { label: "Final CTA" },
        ),
        formIntro: fields.text({
          label: "Application Form Intro",
          description: "Short text shown above the application form.",
          multiline: true,
        }),
        seo: seoFields,
      },
    }),

    termsPage: singleton({
      label: "Terms & Conditions Page",
      path: "src/content/pages/terms",
      format: { contentField: "body" },
      entryLayout: "content",
      schema: legalPageFields({}),
    }),
    privacyPage: singleton({
      label: "Privacy Policy Page",
      path: "src/content/pages/privacy",
      format: { contentField: "body" },
      entryLayout: "content",
      schema: legalPageFields({
        analyticsNotice: block({
          label: "Cookie and analytics notice",
          description:
            "Explains whether Google Analytics is running and shows the switch to turn it off. Its wording follows the website's real set-up, so it cannot be edited here. Keep it in the cookies part.",
          schema: {},
        }),
      }),
    }),
    wording: singleton({
      label: "Website wording",
      path: "src/content/settings/wording",
      schema: Object.fromEntries(
        Object.entries(WORDING).map(
          ([group, { label, fields: groupFields }]) => [
            group,
            fields.object(
              Object.fromEntries(
                Object.entries(groupFields).map(
                  ([key, field]: [string, WordingField]) => [
                    key,
                    fields.text({
                      label: field.label,
                      description: field.help,
                      multiline: field.multiline ?? false,
                      defaultValue: field.value,
                    }),
                  ],
                ),
              ),
              { label },
            ),
          ],
        ),
      ),
    }),
    siteSettings: singleton({
      label: "Site Settings",
      path: "src/content/settings/site",
      schema: {
        directoryCopy: fields.object(
          {
            businessNodes: fields.object(
              {
                title: fields.text({
                  label: "Business nodes page title",
                  description: "Browser title and default SEO title.",
                }),
                description: fields.text({
                  label: "Business nodes meta description",
                  multiline: true,
                }),
                heroHeading: fields.text({
                  label: "Business nodes hero heading",
                }),
                heroBody: fields.text({
                  label: "Business nodes hero body",
                  multiline: true,
                }),
                heroEyebrow: fields.text({
                  label: "Business nodes hero eyebrow",
                }),
                heroImage: fields.image({
                  label: "Business nodes hero image",
                  directory: "src/assets/images/pages/site-settings",
                  publicPath: "../../assets/images/pages/site-settings/",
                }),
                primaryCtaLabel: fields.text({
                  label: "Business nodes hero button",
                }),
                primaryCtaLink: fields.text({
                  label: "Business nodes hero button link",
                }),
                directoryEyebrow: fields.text({
                  label: "Business nodes section eyebrow",
                }),
                directoryHeading: fields.text({
                  label: "Business nodes section heading",
                }),
                assistanceEyebrow: fields.text({
                  label: "Assistance section eyebrow",
                }),
                assistanceHeading: fields.text({
                  label: "Assistance section heading",
                }),
                assistanceBody: fields.text({
                  label: "Assistance section body",
                  multiline: true,
                }),
                assistanceImage: fields.image({
                  label: "Assistance section image",
                  directory: "src/assets/images/pages/site-settings",
                  publicPath: "../../assets/images/pages/site-settings/",
                }),
              },
              { label: "Business Nodes Directory" },
            ),
            properties: fields.object(
              {
                title: fields.text({
                  label: "Properties page title",
                  description: "Browser title and default SEO title.",
                }),
                description: fields.text({
                  label: "Properties meta description",
                  multiline: true,
                }),
                heading: fields.text({ label: "Properties page heading" }),
                lead: fields.text({
                  label: "Properties page introduction",
                  multiline: true,
                }),
                heroEyebrow: fields.text({ label: "Properties hero eyebrow" }),
                regionLabel: fields.text({ label: "Properties region label" }),
                searchNavLabel: fields.text({
                  label: "Property search navigation label",
                }),
                networkNavLabel: fields.text({
                  label: "Network navigation label",
                }),
                networkEyebrow: fields.text({ label: "Network eyebrow" }),
                networkHeading: fields.text({ label: "Network heading" }),
                networkBody: fields.text({
                  label: "Network body",
                  multiline: true,
                }),
                networkImage: fields.image({
                  label: "Network section image",
                  directory: "src/assets/images/pages/site-settings",
                  publicPath: "../../assets/images/pages/site-settings/",
                }),
                networkCtaLabel: fields.text({ label: "Network CTA label" }),
                networkCtaLink: fields.text({ label: "Network CTA link" }),
              },
              { label: "Properties Directory" },
            ),
          },
          { label: "Directory Page Content" },
        ),
        uiCopy: fields.object(
          {
            home: fields.object(
              {
                businessTravelNav: fields.text({
                  label: "Business travel nav",
                }),
                businessNodesNav: fields.text({ label: "Find a location nav" }),
                featuredNav: fields.text({ label: "Featured stays nav" }),
                corporateNav: fields.text({ label: "For companies nav" }),
                assistanceNav: fields.text({ label: "Get help nav" }),
                propertiesNav: fields.text({ label: "For properties nav" }),
                viewAllProperties: fields.text({
                  label: "View all properties label",
                }),
              },
              { label: "Home UI copy" },
            ),
            businessNodes: fields.object(
              {
                directoryNav: fields.text({ label: "Directory nav" }),
                accommodationNav: fields.text({ label: "Accommodation nav" }),
                assistanceNav: fields.text({ label: "Assistance nav" }),
                propertiesNav: fields.text({
                  label: "Properties link label",
                }),
                propertiesEyebrow: fields.text({
                  label: "Properties eyebrow",
                }),
                propertiesHeading: fields.text({
                  label: "Properties heading",
                }),
                askLabel: fields.text({ label: "Ask ACOSA label" }),
              },
              { label: "Business nodes UI copy" },
            ),
            properties: fields.object(
              {
                searchNav: fields.text({ label: "Search nav" }),
                networkNav: fields.text({ label: "Network nav" }),
              },
              { label: "Properties UI copy" },
            ),
            forCompanies: fields.object(
              {
                whoWeHelpNav: fields.text({ label: "Who we help nav" }),
                discoveryNav: fields.text({ label: "Discovery nav" }),
                teamsNav: fields.text({ label: "Teams nav" }),
                contactNav: fields.text({ label: "Contact nav" }),
                selfServiceLabel: fields.text({
                  label: "Self-service label",
                }),
                assistedLabel: fields.text({ label: "Assisted label" }),
                teamsEyebrow: fields.text({ label: "Teams eyebrow" }),
                requirementsIntro: fields.text({
                  label: "Requirements introduction",
                  multiline: true,
                }),
              },
              { label: "For companies UI copy" },
            ),
            listYourProperty: fields.object(
              {
                whoWeWorkWithNav: fields.text({
                  label: "Who we work with nav",
                }),
                includedNav: fields.text({ label: "Included nav" }),
                standardsNav: fields.text({ label: "Standards nav" }),
                visibilityNav: fields.text({ label: "Visibility nav" }),
                pricingNav: fields.text({ label: "Pricing nav" }),
                joinNav: fields.text({ label: "Join nav" }),
                worksWithIntro: fields.text({
                  label: "Works with introduction",
                }),
                whyAcosaLabel: fields.text({ label: "Why ACOSA label" }),
                whyAcosaLink: fields.text({ label: "Why ACOSA link" }),
                listingSupportEyebrow: fields.text({
                  label: "Listing support eyebrow",
                }),
                joinHeading: fields.text({ label: "Join heading" }),
              },
              { label: "List your property UI copy" },
            ),
            contact: fields.object(
              {
                routesEyebrow: fields.text({ label: "Routes eyebrow" }),
                routesHeading: fields.text({ label: "Routes heading" }),
                readyHeading: fields.text({ label: "Ready heading" }),
                readyBody: fields.text({
                  label: "Ready body",
                  multiline: true,
                }),
                bookingCta: fields.text({ label: "Booking CTA" }),
                applicationCta: fields.text({ label: "Application CTA" }),
                whatsappCta: fields.text({ label: "WhatsApp CTA" }),
                linkedinCta: fields.text({ label: "LinkedIn CTA" }),
                followHeading: fields.text({ label: "Follow heading" }),
              },
              { label: "Contact UI copy" },
            ),
          },
          { label: "Editable interface copy" },
        ),
        navigation: fields.array(
          fields.object(
            {
              label: fields.text({
                label: "Navigation label",
                validation: { isRequired: true },
              }),
              link: fields.text({
                label: "Destination",
                description: "Use a site path such as /properties or /contact.",
                validation: { isRequired: true },
              }),
              subItems: fields.array(
                fields.object({
                  label: fields.text({
                    label: "Dropdown label",
                    validation: { isRequired: true },
                  }),
                  link: fields.text({
                    label: "Dropdown destination",
                    validation: { isRequired: true },
                  }),
                }),
                {
                  label: "Dropdown items",
                  itemLabel: (props) => props.fields.label.value || "Item",
                },
              ),
            },
            { label: "Navigation item" },
          ),
          {
            label: "Main navigation",
            description:
              "Primary links shown in the desktop and mobile navigation. Keep destinations as site paths.",
            itemLabel: (props) => props.fields.label.value || "Link",
          },
        ),
        footerColumns: fields.array(
          fields.object(
            {
              title: fields.text({
                label: "Column title",
                validation: { isRequired: true },
              }),
              links: fields.array(
                fields.object({
                  label: fields.text({
                    label: "Link label",
                    validation: { isRequired: true },
                  }),
                  link: fields.text({
                    label: "Destination",
                    description:
                      "Use a site path, anchor, mailto link, or full external URL.",
                    validation: { isRequired: true },
                  }),
                }),
                {
                  label: "Column links",
                  itemLabel: (props) => props.fields.label.value || "Link",
                },
              ),
            },
            { label: "Footer column" },
          ),
          {
            label: "Footer link columns",
            description:
              "Organise the footer links shown across the site. Keep labels short and destinations valid.",
            itemLabel: (props) => props.fields.title.value || "Column",
          },
        ),
        logos: fields.object(
          {
            light: fields.object(
              {
                image: fields.image({
                  label: "Light Logo",
                  description:
                    "Logo for light backgrounds (e.g. white navbar). SVG or PNG with transparency.",
                  directory: "src/assets/images/brand",
                  publicPath: "../../assets/images/brand/",
                  validation: { isRequired: true },
                }),
                alt: fields.text({ label: "Alt Text", defaultValue: "ACOSA" }),
              },
              { label: "Light Mode Logo" },
            ),
            dark: fields.object(
              {
                image: fields.image({
                  label: "Dark Logo",
                  description:
                    "Logo for dark backgrounds (e.g. navy navbar and footer). SVG or PNG with transparency.",
                  directory: "src/assets/images/brand",
                  publicPath: "../../assets/images/brand/",
                  validation: { isRequired: true },
                }),
                alt: fields.text({ label: "Alt Text", defaultValue: "ACOSA" }),
              },
              { label: "Dark Mode Logo" },
            ),
          },
          { label: "Logos" },
        ),
        footerDescription: fields.text({
          label: "Footer Description",
          description:
            "Short tagline shown under the ACOSA logo in the site footer. Keep under 200 characters.",
          multiline: true,
        }),
        defaultWhatsapp: fields.text({
          label: "Default WhatsApp Number",
          description:
            "The main ACOSA WhatsApp number shown on the homepage and contact page. International format, no spaces, no +. E.g. 27721234567.",
          validation: { isRequired: true },
        }),
        enquiryEmail: fields.text({
          label: "Enquiry Email",
          description:
            "All contact form and listing application submissions are sent to this address. Keep it up to date.",
          validation: { isRequired: true },
        }),
        phone: fields.text({
          label: "Main Phone Number",
          description:
            "The main ACOSA phone number used for telephone contact links.",
        }),
        socialLinks: fields.array(
          fields.object({
            label: fields.text({
              label: "Platform name",
              description:
                "Use the platform name exactly as it should appear, for example LinkedIn, Instagram or Facebook.",
              validation: { isRequired: true },
            }),
            url: fields.url({
              label: "Profile URL",
              description:
                "Full profile URL, for example https://www.linkedin.com/company/acosa",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Social links",
            description:
              "Add the public profiles that should show in the footer. Supported platforms include LinkedIn, Instagram, Facebook, X, YouTube, TikTok and Pinterest.",
            itemLabel: (props) => props.fields.label.value || "Link",
          },
        ),
      },
    }),
  },
});
