import {
  Sparkles,
  Search,
  User,
  Menu,
  X,
  Star,
  Layers3,
  Globe2,
  Copy,
  Play,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Minus,
  Plus,
  Video,
  Code2,
  Megaphone,
  ArrowRight,
  ChartNoAxesCombined,
  LayoutGrid,
  Target,
  Check,
  Rocket,
} from "lucide-react";

const ICONS = {
  sparkles: Sparkles,
  search: Search,
  user: User,
  menu: Menu,
  x: X,
  star: Star,
  "layers-3": Layers3,
  "globe-2": Globe2,
  copy: Copy,
  play: Play,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  monitor: Monitor,
  minus: Minus,
  plus: Plus,
  video: Video,
  "code-2": Code2,
  megaphone: Megaphone,
  "arrow-right": ArrowRight,
  "chart-no-axes-combined": ChartNoAxesCombined,
  "layout-grid": LayoutGrid,
  target: Target,
  check: Check,
  rocket: Rocket,
};

export default function Icon({ name, className }) {
  const Component = ICONS[name];
  if (!Component) return null;
  return <Component className={className} aria-hidden="true" />;
}
