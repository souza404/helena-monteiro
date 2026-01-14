import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface TestimonialItem {
  text: string;
  author: string;
  location: string;
}

export interface ArticleItem {
  title: string;
  summary: string;
  link: string;
}

export interface DifferentialItem {
  text: string;
}
