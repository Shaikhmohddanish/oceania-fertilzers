import {
  Brain,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cog,
  Droplet,
  EllipsisVertical,
  Eye,
  FlaskConical,
  Footprints,
  HandHeart,
  Headphones,
  Heart,
  Layers,
  Leaf,
  Lightbulb,
  LoaderCircle,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Mountain,
  Pause,
  Phone,
  Play,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sprout,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { cx } from "./cx";

// One icon library (Lucide), imported one by one so only these ship.
const ICONS = {
  brain: Brain,
  "calendar-days": CalendarDays,
  "chevron-down": ChevronDown,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  cog: Cog,
  droplet: Droplet,
  "ellipsis-vertical": EllipsisVertical,
  eye: Eye,
  "flask-conical": FlaskConical,
  footprints: Footprints,
  "hand-heart": HandHeart,
  headphones: Headphones,
  heart: Heart,
  layers: Layers,
  leaf: Leaf,
  lightbulb: Lightbulb,
  loader: LoaderCircle,
  mail: Mail,
  "map-pin": MapPin,
  menu: Menu,
  "message-circle": MessageCircle,
  "message-square": MessageSquare,
  mountain: Mountain,
  pause: Pause,
  phone: Phone,
  play: Play,
  plus: Plus,
  "refresh-cw": RefreshCw,
  "shield-check": ShieldCheck,
  "shopping-bag": ShoppingBag,
  "sliders-horizontal": SlidersHorizontal,
  sprout: Sprout,
  "trending-up": TrendingUp,
  users: Users,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

type IconProps = {
  name: IconName;
  size?: 16 | 20 | 24 | 32;
  /** Accessible name when the icon carries meaning on its own; otherwise it is hidden. */
  label?: string;
  className?: string;
};

export function Icon({ name, size = 24, label, className }: IconProps) {
  const Glyph = ICONS[name];
  return (
    <Glyph
      size={size}
      strokeWidth={1.75}
      className={cx("shrink-0", className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
    />
  );
}
