import { LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  image: string;
  link: string;
}

export interface Skill {
  name: string;
  icon?: string; // Legacy text icon support
  svgPath?: string; // Custom SVG path for brand icons
  viewBox?: string; // Viewbox for the SVG
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
}