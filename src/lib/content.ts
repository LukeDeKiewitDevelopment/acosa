import { getCollection, getEntry, getEntries } from "astro:content";
import { WORDING, WORDING_DEFAULTS, type Wording } from "./wording-defaults";
import { tagIconFields } from "./tag-icon-svg";
import type { CollectionEntry } from "astro:content";
import { getImage } from "astro:assets";
import { PROPERTY_TYPES } from "../content.config";
import { provinceLabel } from "./provinces";
import type { PropertyCardItem } from "@/components/custom/property-card";

export { PROVINCES, PROPERTY_TYPES } from "../content.config";
export { provinceLabel } from "./provinces";
export { fill } from "./wording-defaults";
export type Property = CollectionEntry<"properties">;
export type BusinessNode = CollectionEntry<"businessNodes">;
export type Testimonial = CollectionEntry<"testimonials">;

export function propertyTypeLabel(slug: string): string {
  return PROPERTY_TYPES[slug as keyof typeof PROPERTY_TYPES] ?? slug;
}

// ---------------------------------------------------------------------------
// Properties
// ---------------------------------------------------------------------------

/** All published properties (drafts excluded). Use this everywhere on the public site. */
export async function getPublishedProperties(): Promise<Property[]> {
  return getCollection("properties", ({ data }) => data.published);
}

export async function getFeaturedProperties(): Promise<Property[]> {
  const properties = await getPublishedProperties();
  return properties.filter((property) => property.data.featured);
}

export async function getPropertiesByNode(nodeId: string): Promise<Property[]> {
  const properties = await getPublishedProperties();
  return properties.filter(
    (property) => property.data.businessNode.id === nodeId,
  );
}

export async function getPropertiesByProvince(
  province: string,
): Promise<Property[]> {
  const properties = await getPublishedProperties();
  return properties.filter((property) => property.data.province === province);
}

/** Drop references to tags that no longer exist. getEntries() returns
 *  undefined for a deleted or renamed tag, which would otherwise crash the
 *  build when a page reads tag.data. */
function existingEntries<T>(entries: (T | undefined)[]): T[] {
  return entries.filter((entry): entry is T => entry !== undefined);
}

/** Resolve a property's tag references into full entries (name + icon). */
export async function resolvePropertyTags(property: Property) {
  const [essentials, facilities, nearbyConvenience, perfectFor] =
    await Promise.all([
      getEntries(property.data.essentials).then(existingEntries),
      getEntries(property.data.facilities).then(existingEntries),
      getEntries(property.data.nearbyConvenience).then(existingEntries),
      getEntries(property.data.perfectFor).then(existingEntries),
    ]);
  return { essentials, facilities, nearbyConvenience, perfectFor };
}

export type PropertyListingItem = PropertyCardItem & {
  province: string;
  businessNode: string;
  propertyType: string;
  locationAddress: string;
};

/** Server-side payload for PropertyCard / PropertySearch: resolves the hero
 *  image, business node label and essentials once, for every listing page. */
export async function buildPropertyListingItems(
  properties: Property[],
): Promise<PropertyListingItem[]> {
  return Promise.all(
    properties.map(async (property) => {
      const [img, businessNode, essentials] = await Promise.all([
        getImage({
          src: property.data.heroImage,
          widths: [480, 800, 1200],
          sizes: "(min-width: 768px) 50vw, 100vw",
          format: "webp",
          quality: 75,
        }),
        getEntry(property.data.businessNode),
        getEntries(property.data.essentials).then(existingEntries),
      ]);
      return {
        id: property.id,
        name: property.data.name,
        province: property.data.province,
        provinceLabel: provinceLabel(property.data.province),
        businessNode: property.data.businessNode.id,
        // Empty when the node was deleted, so cards show only the province.
        businessNodeLabel: businessNode?.data.name ?? "",
        locationAddress: property.data.location.address,
        propertyType: property.data.propertyType,
        propertyTypeLabel: propertyTypeLabel(property.data.propertyType),
        approved: property.data.acosaApproved.approved,
        shortDescription: property.data.shortDescription,
        essentials: essentials.map((tag) => ({
          name: tag.data.name,
          ...tagIconFields(tag.data.icon),
        })),
        image: {
          src: img.src,
          srcSet: img.srcSet.attribute || undefined,
          sizes: img.attributes.sizes,
          width: img.attributes.width,
          height: img.attributes.height,
        },
        imageAlt: property.data.imageAlt || property.data.name,
      };
    }),
  );
}

// ---------------------------------------------------------------------------
// Business nodes
// ---------------------------------------------------------------------------

export async function getNodes(): Promise<BusinessNode[]> {
  return getCollection("businessNodes", (entry) => entry.data.published);
}

export async function getPopularNodes(): Promise<BusinessNode[]> {
  return getCollection(
    "businessNodes",
    (entry) => entry.data.published && entry.data.featured,
  );
}

export async function getNodesByProvince(
  province?: string,
): Promise<BusinessNode[]> {
  return getCollection(
    "businessNodes",
    (entry) =>
      entry.data.published &&
      (province === undefined || entry.data.province === province),
  );
}

/**
 * A node's map pin as [longitude, latitude], read from the editor's "Map pin"
 * box. Google Maps copies coordinates as "latitude, longitude"; a pair pasted
 * the other way round is accepted too (South African latitudes are negative,
 * longitudes positive). Anything unreadable means no pin.
 */
export function nodeCoordinates(
  node: BusinessNode | undefined,
): [number, number] | undefined {
  const numbers = node?.data.mapPin.match(/-?\d+(?:\.\d+)?/g)?.map(Number);
  if (!numbers || numbers.length !== 2) return undefined;
  let [latitude, longitude] = numbers;
  if (latitude > 0 && longitude < 0)
    [latitude, longitude] = [longitude, latitude];
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return undefined;
  return [longitude, latitude];
}

export type NodeSummary = {
  id: string;
  name: string;
  city: string;
  province: string;
  href: string;
  propertyCount: number;
  longitude?: number;
  latitude?: number;
  image: {
    src: string;
    srcSet?: string;
    sizes?: string;
    width?: number;
    height?: number;
  };
  imageAlt: string;
};

/** Published nodes with their live-property counts, for node choosers. */
export async function buildNodeSummaries(
  province?: string,
): Promise<NodeSummary[]> {
  const [nodes, properties] = await Promise.all([
    getNodesByProvince(province),
    getPublishedProperties(),
  ]);
  const summaries = await Promise.all(
    nodes.map(async (node) => {
      const img = await getImage({
        src: node.data.heroImage,
        widths: [160, 400, 800],
        sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
        format: "webp",
        quality: 75,
      });
      const coordinates = nodeCoordinates(node);
      return {
        id: node.id,
        name: node.data.name,
        city: node.data.city || "",
        province: node.data.province,
        href: `/business-nodes/${node.data.province}/${node.id}/`,
        propertyCount: properties.filter(
          (property) => property.data.businessNode.id === node.id,
        ).length,
        longitude: coordinates?.[0],
        latitude: coordinates?.[1],
        image: {
          src: img.src,
          srcSet: img.srcSet.attribute || undefined,
          sizes: img.attributes.sizes,
          width: img.attributes.width,
          height: img.attributes.height,
        },
        imageAlt: node.data.imageAlt || `${node.data.name} business district`,
      };
    }),
  );
  // Nodes with live accommodation first, then alphabetical.
  return summaries.sort(
    (a, b) =>
      Number(b.propertyCount > 0) - Number(a.propertyCount > 0) ||
      a.name.localeCompare(b.name),
  );
}

export async function getActiveProvinces(): Promise<
  { slug: string; label: string; nodeCount: number }[]
> {
  const nodes = await getNodes();
  const counts = new Map<string, number>();
  for (const node of nodes) {
    counts.set(node.data.province, (counts.get(node.data.province) ?? 0) + 1);
  }
  return [...counts.entries()].map(([slug, nodeCount]) => ({
    slug,
    label: provinceLabel(slug),
    nodeCount,
  }));
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  return getCollection("testimonials", ({ data }) => data.published);
}

export async function getTestimonialsForProperty(
  propertyId: string,
): Promise<Testimonial[]> {
  return getCollection(
    "testimonials",
    ({ data }) => data.published && data.property?.id === propertyId,
  );
}

/** Testimonials not linked to any property (general / property-owner reviews). */
export async function getGeneralTestimonials(): Promise<Testimonial[]> {
  return getCollection(
    "testimonials",
    ({ data }) => data.published && !data.property,
  );
}

// ---------------------------------------------------------------------------
// Singletons
// ---------------------------------------------------------------------------

export async function getSiteSettings() {
  const settings = await getEntry("siteSettings", "site");
  if (!settings)
    throw new Error("Site settings not found: src/content/settings/site.yaml");
  // Pages read settings before building links, so the editable general
  // email subject is in place for resolveCtaLink below.
  generalEmailSubject = (await getWording()).messages.generalEmailSubject;
  return settings;
}

/** Website wording (Settings > Website wording), with defaults for empty boxes. */
export async function getWording(): Promise<Wording> {
  const entry = await getEntry("wording", "wording");
  return entry ? (entry.data as Wording) : WORDING_DEFAULTS;
}

/** Only the wording groups a component needs, to keep page size down. */
export function wordingFor<G extends keyof Wording>(
  wording: Wording,
  ...groups: G[]
): Pick<Wording, G> {
  return Object.fromEntries(groups.map((g) => [g, wording[g]])) as Pick<
    Wording,
    G
  >;
}

let generalEmailSubject: string =
  WORDING.messages.fields.generalEmailSubject.value;

export async function getHomePage() {
  const page = await getEntry("homePage", "home");
  if (!page) throw new Error("Home page content not found");
  return page;
}

// ---------------------------------------------------------------------------
// WhatsApp
// ---------------------------------------------------------------------------

/** Build a wa.me link. Number must be international format digits only, e.g. 27125550181. */
export function whatsappLink(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(
  email: string,
  subject: string,
  body?: string,
): string {
  // encodeURIComponent, not URLSearchParams: mail apps show "+" literally (RFC 6068 wants %20).
  const query = `subject=${encodeURIComponent(subject)}`;
  return `mailto:${email}?${body ? `${query}&body=${encodeURIComponent(body)}` : query}`;
}

export function isConfiguredContactValue(value: string): boolean {
  return value.trim().length > 0 && !value.includes("[INSERT");
}

export function resolveCtaLink(
  link: string,
  options: {
    email: string;
    emailSubject?: string;
    emailBody?: string;
    whatsappNumber?: string;
    whatsappMessage?: string;
  },
): string {
  if (link === "email") {
    if (!isConfiguredContactValue(options.email)) return "/contact/";
    return mailtoLink(
      options.email,
      options.emailSubject ?? generalEmailSubject,
      options.emailBody,
    );
  }
  if (link === "whatsapp") {
    const whatsappNumber = options.whatsappNumber ?? "";
    if (!isConfiguredContactValue(whatsappNumber)) return "/contact/";
    return whatsappLink(whatsappNumber, options.whatsappMessage);
  }
  return link;
}
