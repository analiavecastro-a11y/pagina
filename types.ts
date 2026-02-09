import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface RecommendationItem {
  title: string;
  description: string;
  icon?: React.ReactNode;
  category: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}