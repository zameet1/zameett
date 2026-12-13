import { ABAYA_FACTS } from "@/data/abayaFacts";

const isPresent = (value) => {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
};

const joinList = (value) => (Array.isArray(value) ? value.join(", ") : value);

const formatRange = (from, to, unit) => {
  if (isPresent(from) && isPresent(to)) return `${from}–${to} ${unit}`;
  if (isPresent(from)) return `From ${from} ${unit}`;
  if (isPresent(to)) return `Up to ${to} ${unit}`;
  return null;
};

const formatUsdRange = (from, to) => {
  if (isPresent(from) && isPresent(to)) return `$${from}–$${to} USD`;
  if (isPresent(from)) return `From $${from} USD`;
  if (isPresent(to)) return `Up to $${to} USD`;
  return null;
};

const describeCostExample = (example) => {
  if (!example || typeof example !== "object") return null;
  const details = [
    example.description,
    example.fabric,
    example.embellishment,
    isPresent(example.quantity) ? `${example.quantity} pieces` : null,
    formatUsdRange(example.exFactoryUsdFrom, example.exFactoryUsdTo),
  ].filter(isPresent);

  return details.join(" · ");
};

const describeShipping = (entry) => {
  if (!entry || typeof entry !== "object") return null;
  const transit = isPresent(entry.typicalDays) ? `${entry.typicalDays} days` : null;
  return [entry.region, entry.method, transit].filter(isPresent).join(" · ");
};

export default function AbayaFactsBox({ facts = ABAYA_FACTS, include = null }) {
  const shouldInclude = (key) => (
    key === "asOf"
    || !Array.isArray(include)
    || include.includes(key)
    || include.includes(key.split(".")[0])
  );
  const samplingCredit = facts.sampling?.creditedAgainstBulk;
  const rows = [
    ["asOf", "Figures confirmed", facts.asOf],
    ["location", "Location", facts.location],
    ["garmentTypes", "Garment types", joinList(facts.garmentTypes)],
    ["fabrics", "Fabrics", joinList(facts.fabrics)],
    ["sizeRange", "Size range", facts.sizeRange],
    ["moq.perStyle", "MOQ per style", facts.moq?.perStyle],
    ["moq.perColour", "MOQ per colour", facts.moq?.perColour],
    ["moq.notes", "MOQ notes", facts.moq?.notes],
    ["sampling.fee", "Sampling fee", formatUsdRange(facts.sampling?.feeFromUsd, facts.sampling?.feeToUsd)],
    ["sampling.leadTimeDays", "Sampling lead time", isPresent(facts.sampling?.leadTimeDays) ? `${facts.sampling.leadTimeDays} days` : null],
    [
      "sampling.creditedAgainstBulk",
      "Sampling fee credited against bulk",
      isPresent(samplingCredit)
        ? (typeof samplingCredit === "boolean" ? (samplingCredit ? "Yes" : "No") : samplingCredit)
        : null,
    ],
    ["bulkLeadTimeWeeks", "Bulk lead time", formatRange(facts.bulkLeadTimeWeeks?.from, facts.bulkLeadTimeWeeks?.to, "weeks")],
    ["paymentTerms", "Payment terms", facts.paymentTerms],
    ["techPack.pagesTypical", "Typical tech-pack pages", facts.techPack?.pagesTypical],
    ["techPack.fileFormats", "Tech-pack file formats", joinList(facts.techPack?.fileFormats)],
    ["techPack.turnaroundDays", "Tech-pack turnaround", isPresent(facts.techPack?.turnaroundDays) ? `${facts.techPack.turnaroundDays} days` : null],
    ["techPack.revisionsIncluded", "Tech-pack revisions", facts.techPack?.revisionsIncluded],
  ].filter(([key, , value]) => shouldInclude(key) && isPresent(value));

  const costExamples = shouldInclude("unitCostExamples") && Array.isArray(facts.unitCostExamples)
    ? facts.unitCostExamples.map(describeCostExample).filter(isPresent)
    : [];
  const shippingRows = shouldInclude("shipping") && Array.isArray(facts.shipping)
    ? facts.shipping.map(describeShipping).filter(isPresent)
    : [];
  const publishableAssetCount = shouldInclude("publishableAssets") && Array.isArray(facts.publishableAssets)
    ? facts.publishableAssets.filter(isPresent).length
    : 0;

  if (!rows.length && !costExamples.length && !shippingRows.length && !publishableAssetCount) return null;

  return (
    <aside className="abaya-facts-box" aria-label="Abaya project facts">
      <dl>
        {rows.map(([key, label, value]) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {costExamples.map((value, index) => (
          <div key={`cost-example-${index + 1}`}>
            <dt>Unit cost example {index + 1}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {shippingRows.map((value, index) => (
          <div key={`shipping-${index + 1}`}>
            <dt>Shipping route {index + 1}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {publishableAssetCount ? (
          <div>
            <dt>Permission-cleared references</dt>
            <dd>{publishableAssetCount}</dd>
          </div>
        ) : null}
      </dl>
      <p>Guide figures; every project is quoted from its brief.</p>
    </aside>
  );
}
