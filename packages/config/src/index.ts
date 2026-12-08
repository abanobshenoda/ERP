/**
 * BME ERP - Shared Configurations
 */

export const colors = {
  primary: '#01224B',
  secondary: '#1F9CF8',
  background: '#F7F7F7',
  text: {
    primary: '#01224B',
    secondary: '#4B5563',
    muted: '#6B7280',
  },
};

export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  appName: 'BME ERP',
  appVersion: '0.1.0',
  locale: 'ar-EG',
  timezone: 'Africa/Cairo',
};