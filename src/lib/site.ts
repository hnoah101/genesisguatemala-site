/** Draft builds show "to confirm" notes and tell search engines to stay away. Launch with PUBLIC_DRAFT=false. */
export const isDraft = import.meta.env.PUBLIC_DRAFT !== 'false';

export const email = 'info@genesisguatemala.org';

/**
 * Stripe Payment Links. A null link has not been created yet: draft builds
 * show it as pending, public builds leave it out.
 */
export const paymentLinks = {
  monthly: 'https://buy.stripe.com/00waEYdUw6Ov3fA34s18c00',
  yearly: null,
  once: null,
} as const satisfies Record<string, string | null>;
