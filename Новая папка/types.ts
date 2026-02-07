
// Import React to use React.ReactNode in interface definitions
import React from 'react';

export interface NavItem {
  label: string;
  active?: boolean;
}

export interface StatData {
  title: string;
  value: string;
  change?: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

export interface ProgressCategory {
  label: string;
  percentage: number;
  color: string;
  icon: React.ReactNode;
}