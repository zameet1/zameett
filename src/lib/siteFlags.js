// Keep disabled products intact while temporarily removing the public shop.
export const SHOP_ENABLED = false;

// Basic mode delays every optional measurement script until its matching
// consent category is granted. Advanced mode can provide better modelled
// measurement, but it loads Google Tag Manager with storage denied before the
// visitor decides. TODO(owner): confirm the preferred mode for UK/EU visitors.
export const CONSENT_MODE = "basic";

// Removable seasonal presentation layer. The client runtime removes the
// presentation after this date even when a static Hostinger build stays live.
export const CHRISTMAS_DECOR_ENABLED = true;
export const CHRISTMAS_DECOR_EXPIRES_AT = "2027-01-07T00:00:00+05:00";
