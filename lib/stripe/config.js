/**
 * Stripe Configuration
 *
 * Initializes and exports the Stripe instance with the publishable key
 */

import { loadStripe } from "@stripe/stripe-js";

// Stripe publishable key (sandbox/test environment)
const STRIPE_PUBLISHABLE_KEY =
  "pk_live_51SstjuGbMiJ4H3K1PrEP4MHuxCHjBDV7L4GLA4DM5KWPBjOS8J0HrtH83rKisarRekKGSerbpiNzIPFdOhrGpT79007ReffiKj";

// Initialize Stripe
// This is a promise that resolves with the Stripe instance
export const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
