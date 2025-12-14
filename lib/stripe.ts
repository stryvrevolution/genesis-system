import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
});

export const PRICE_IDS = {
  tier1: process.env.STRIPE_PRICE_TIER1_RAPPORT!,
  tier2: process.env.STRIPE_PRICE_TIER2_DIAGNOSTIC!,
  tier3: process.env.STRIPE_PRICE_TIER3_COACHING!,
};
