import {
  BadgeCheck,
  Bath,
  Briefcase,
  Calendar,
  CalendarDays,
  Car,
  Check,
  Coffee,
  Cross,
  Dumbbell,
  Fuel,
  HardHat,
  Laptop,
  Plane,
  Presentation,
  Shirt,
  ShoppingBag,
  Stethoscope,
  Store,
  Table,
  TrainFront,
  Tv,
  User,
  Users,
  Utensils,
  Waves,
  Wind,
  Wifi,
  Zap,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { createElement, forwardRef } from "react";

/* Icons for the Keystatic tag collections (essentials, facilities, nearby
   convenience, perfect for). Each tag stores a Lucide icon name; this
   explicit map keeps client bundles small. lib/lucide.ts imports the whole
   icon set, so it's server-only. A tag whose icon isn't listed here shows a
   check mark; add it here when a new icon is used in the CMS. */
const TAG_ICONS: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  bath: Bath,
  briefcase: Briefcase,
  calendar: Calendar,
  "calendar-days": CalendarDays,
  car: Car,
  coffee: Coffee,
  cross: Cross,
  dumbbell: Dumbbell,
  fuel: Fuel,
  "hard-hat": HardHat,
  laptop: Laptop,
  plane: Plane,
  presentation: Presentation,
  shirt: Shirt,
  "shopping-bag": ShoppingBag,
  stethoscope: Stethoscope,
  store: Store,
  table: Table,
  "train-front": TrainFront,
  tv: Tv,
  user: User,
  users: Users,
  utensils: Utensils,
  waves: Waves,
  wind: Wind,
  wifi: Wifi,
  zap: Zap,
};

export type IconTag = { name: string; icon: string; iconSvg?: string };

export function isBuiltInTagIcon(name: string): boolean {
  return name.trim().toLowerCase() in TAG_ICONS;
}

/* Any other Lucide icon arrives as SVG markup drawn at build time
   (lib/tag-icon-svg.ts) and is shown with Lucide's usual outline. */
const svgIcons = new Map<string, LucideIcon>();
function svgIcon(svg: string): LucideIcon {
  let Icon = svgIcons.get(svg);
  if (!Icon) {
    Icon = forwardRef<SVGSVGElement, LucideProps>(function TagSvgIcon(
      { size = 24, strokeWidth = 2, className, ...rest },
      ref,
    ) {
      return createElement("svg", {
        ref,
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: ["lucide", className].filter(Boolean).join(" "),
        ...rest,
        dangerouslySetInnerHTML: { __html: svg },
      });
    }) as unknown as LucideIcon;
    svgIcons.set(svg, Icon);
  }
  return Icon;
}

export function tagIcon(name: string | undefined, svg?: string): LucideIcon {
  const builtIn = name && TAG_ICONS[name.trim().toLowerCase()];
  if (builtIn) return builtIn;
  return svg ? svgIcon(svg) : Check;
}
