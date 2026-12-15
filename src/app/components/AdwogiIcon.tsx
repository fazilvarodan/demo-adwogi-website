"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleDot,
  Clapperboard,
  Compass,
  Edit3,
  Filter,
  Globe,
  Globe2,
  Languages,
  Mail,
  Megaphone,
  MessageCircle,
  MonitorCheck,
  Monitor,
  MousePointerClick,
  Network,
  Package,
  Palette,
  PenTool,
  Phone,
  PlayCircle,
  Search,
  Share2,
  Shapes,
  Sparkles,
  Target,
  TrendingUp,
  Tv,
  Video,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  arrow_downward: ArrowDown,
  arrow_forward: ArrowRight,
  arrow_back: ArrowLeft,
  arrow_outward: ArrowUpRight,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  north_east: ArrowUpRight,
  hub: Network,
  ads_click: MousePointerClick,
  campaign: Megaphone,
  conversion_path: Target,
  auto_awesome: Sparkles,
  filter_alt: Filter,
  public: Globe2,
  bolt: Zap,
  check_circle: CircleCheck,
  radio_button_checked: CircleDot,
  trending_up: TrendingUp,
  chat: MessageCircle,
  close: X,
  language: Languages,
  call: Phone,
  mail: Mail,
  calendar_month: CalendarDays,
  share: Share2,
  search: Search,
  play_circle: PlayCircle,
  business_center: BriefcaseBusiness,
  monitoring: BarChart3,
  travel_explore: Globe,
  web: MonitorCheck,
  analytics: BarChart3,
  check: Check,
  edit_note: Edit3,
  palette: Palette,
  explore: Compass,
  draw: PenTool,
  inventory_2: Package,
  devices: Monitor,
  menu_book: BookOpen,
  movie_edit: Clapperboard,
  animation: Shapes,
  live_tv: Tv,
  videocam: Video,
};

export default function AdwogiIcon({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const Icon = icons[children] ?? CircleDot;
  let size = 20;
  if (className.includes("text-[28px]") || className.includes("text-headline-md")) size = 28;
  else if (className.includes("text-body-md")) size = 16;
  else if (className.includes("text-title-md")) size = 16;

  return (
    <Icon
      aria-hidden="true"
      className={`${className} shrink-0`}
      size={size}
      strokeWidth={1.8}
    />
  );
}
