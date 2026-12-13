export const ABAYA_FACTS = {
  // TODO(owner): Confirm the month and year these figures were checked (for example, "Month YYYY").
  asOf: null,
  // TODO(owner): Confirm the city that may be stated on manufacturing pages.
  location: null,
  // TODO(owner): Confirm the garment types Zameett currently accepts for development or manufacturing support.
  garmentTypes: null,
  // TODO(owner): Confirm the fabrics Zameett currently works with for these garments.
  fabrics: null,
  // TODO(owner): Confirm the available size range and any project-specific qualification.
  sizeRange: null,
  moq: {
    // TODO(owner): Confirm the manufacturing minimum per style.
    perStyle: null,
    // TODO(owner): Confirm the manufacturing minimum per colour.
    perColour: null,
    // TODO(owner): Explain how fabric, colour, embellishment, trims, packaging and suppliers can change the minimum.
    notes: null,
  },
  sampling: {
    // TODO(owner): Confirm the lowest current sampling fee in USD.
    feeFromUsd: null,
    // TODO(owner): Confirm the highest current sampling fee in USD.
    feeToUsd: null,
    // TODO(owner): Confirm the usual project-specific sampling lead time in days.
    leadTimeDays: null,
    // TODO(owner): Confirm whether the sampling fee is credited against an approved bulk order.
    creditedAgainstBulk: null,
  },
  bulkLeadTimeWeeks: {
    // TODO(owner): Confirm the shortest current bulk lead-time guide in weeks.
    from: null,
    // TODO(owner): Confirm the longest current bulk lead-time guide in weeks.
    to: null,
  },
  // TODO(owner): Supply 2–4 real past quotes or current guide prices with description, fabric, embellishment, quantity, exFactoryUsdFrom and exFactoryUsdTo.
  unitCostExamples: null,
  // TODO(owner): Confirm UK, GCC and US shipping rows with region, method and typicalDays.
  shipping: null,
  // TODO(owner): Confirm the payment terms that may be published.
  paymentTerms: null,
  techPack: {
    // TODO(owner): Confirm the typical number of pages without duplicating package prices from pricing.js.
    pagesTypical: null,
    // TODO(owner): Confirm the file formats normally handed over.
    fileFormats: null,
    // TODO(owner): Confirm the usual project-specific turnaround in days.
    turnaroundDays: null,
    // TODO(owner): Confirm the number or wording of included revision rounds against pricing.js.
    revisionsIncluded: null,
  },
  // TODO(owner): Supply permission-cleared repository paths for real abaya tech-pack pages, annotated flats and sample photos.
  publishableAssets: null,
};

export default ABAYA_FACTS;
