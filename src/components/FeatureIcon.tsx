import React from 'react';
import {
  LayoutDashboard,
  Truck,
  Mail,
  ChartNoAxesCombined,
  Tags,
  Store,
  Wrench,
  MapPin,
  Share2,
  Images,
  Settings2,
  Search,
  CircleCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const RULES: [RegExp, LucideIcon][] = [
  [/coupon|discount/i, Tags],
  [/dashboard/i, LayoutDashboard],
  [/admin panel/i, Settings2],
  [/shipping|delivery/i, Truck],
  [/email|notification|contact form/i, Mail],
  [/merchant/i, Store],
  [/analytics/i, ChartNoAxesCombined],
  [/seo/i, Search],
  [/maps?\b/i, MapPin],
  [/social/i, Share2],
  [/gallery/i, Images],
  [/maintenance|support/i, Wrench],
];

export const getFeatureIcon = (text: string): LucideIcon =>
  RULES.find(([re]) => re.test(text))?.[1] ?? CircleCheck;

export const FeatureIcon: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const Icon = getFeatureIcon(text);
  return <Icon className={className} strokeWidth={2} />;
};
