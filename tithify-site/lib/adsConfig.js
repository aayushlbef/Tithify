/**
 * Google AdSense & Ads Configuration for Tithify Site
 *
 * How to activate live Google AdSense ads:
 * 1. Once your Google AdSense account is approved, provide your Publisher ID
 *    either here (clientId: "ca-pub-XXXXXXXXXXXXXXXX") or via NEXT_PUBLIC_ADSENSE_CLIENT_ID env var.
 * 2. In Google AdSense, create display ad units (Skyscraper / Vertical unit for sidebars, and Responsive Display).
 * 3. Fill in the slot IDs below (or in .env.local).
 *
 * When clientId is empty, clean placeholder slots are displayed to prevent Cumulative Layout Shift (CLS)
 * and provide visual spots ready for deployment.
 */

export const ADS_CONFIG = {
  // Google AdSense Publisher ID (e.g., 'ca-pub-1234567890123456')
  clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",

  // Specific ad slot IDs from your Google AdSense dashboard
  slots: {
    faqLeft: process.env.NEXT_PUBLIC_ADS_FAQ_LEFT || "",
    faqRight: process.env.NEXT_PUBLIC_ADS_FAQ_RIGHT || "",
    faqMobile: process.env.NEXT_PUBLIC_ADS_FAQ_MOBILE || "",
  },

  // Whether to show placeholder boxes when no clientId is provided
  showPlaceholders: true,
};
