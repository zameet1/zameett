const ISO_GARMENT_MEASUREMENT = {
  label: "ISO 18890:2018 — standard method of garment measurement",
  href: "https://www.iso.org/standard/63693.html",
  note: "ISO overview of the standard used to define main garment measurement points and methods.",
};

const ISO_CARE_LABELLING = {
  label: "ISO 3758:2023 — textile care-labelling symbols",
  href: "https://www.iso.org/standard/74401.html",
  note: "ISO overview of the current international system for textile care-labelling symbols.",
};

const UK_TEXTILE_LABELLING = {
  label: "UK Government — textile labelling guidance",
  href: "https://www.gov.uk/guidance/textile-labelling",
  note: "Current UK guidance on fibre-content labelling responsibilities for textile products.",
};

const FTC_APPAREL_LABELLING = {
  label: "US Federal Trade Commission — apparel labelling",
  href: "https://www.ftc.gov/news-events/topics/tools-consumers/apparel-labeling",
  note: "FTC overview of US fibre, origin, business-identity and care-labelling requirements.",
};

const ADOBE_PATTERN_GUIDE = {
  label: "Adobe Illustrator — create and edit patterns",
  href: "https://helpx.adobe.com/illustrator/how-to/create-pattern.html",
  note: "Adobe's official overview of pattern tiles, repeat options and editing in Illustrator.",
};

export const BLOG_SOURCE_SETS = {
  "Tech Packs & Fashion Development": [ISO_GARMENT_MEASUREMENT, UK_TEXTILE_LABELLING],
  "Modest Wear & Abaya Manufacturing": [ISO_CARE_LABELLING, UK_TEXTILE_LABELLING],
  "Fashion Brand Development & Production": [UK_TEXTILE_LABELLING, FTC_APPAREL_LABELLING],
  "Textile & Print Design": [ADOBE_PATTERN_GUIDE, ISO_CARE_LABELLING],
};

const FIGURES = {
  "abaya-size-guide": {
    src: "/services/abaya-3.jpeg",
    alt: "Open abaya illustration beside technical drawings and a measurement sheet",
    caption: "Mark the shoulder and hem on the drawing so the person measuring the sample can follow the same line. Show a second view if the back falls lower.",
  },
  "abaya-manufacturing-cost": {
    src: "/services/manufacturing-3.jpeg",
    alt: "Zameett product-development graphic showing fashion sketches and a studio workflow",
    caption: "A Zameett educational graphic showing product-development inputs. A manufacturing quote still requires the exact garment, materials, quantity and supplier scope.",
  },
  "complete-abaya-manufacturing-process": {
    src: "/services/manufacturing-2.jpeg",
    alt: "Zameett development graphic with colourways, technical documentation and garment details",
    caption: "Development evidence should connect colourways, technical documentation and approved garment details before production release.",
  },
  "how-to-create-a-tech-pack-for-abayas": {
    src: "/images/techpack.jpeg",
    alt: "Abaya technical flats, measurement table and material references",
    caption: "A Zameett technical-documentation reference showing flats, measurements and material information for an abaya-style garment.",
  },
  "fabric-guide-abayas-modest-dresses": {
    src: "/images/28.jpeg",
    alt: "Organised fabric swatches in neutral and muted colour groups",
    caption: "Physical swatches help compare colour, surface and hand. Final fabric suitability still needs product-specific review and appropriate testing.",
  },
  "fabric-sourcing-checklist-fashion-brand": {
    src: "/images/31.jpeg",
    alt: "Fabric swatches, drape references and material-selection workspace",
    caption: "A material-selection workspace should keep physical references, supplier details and approval status together.",
  },
  "production-management-fashion-brand": {
    src: "/images/13.jpeg",
    alt: "Zameett fashion-development workspace with garments and workstations",
    caption: "A working development environment still needs one current specification, named decision owners and recorded approvals.",
  },
  "what-is-a-tech-pack": {
    src: "/services/abaya-1.jpeg",
    alt: "Zameett educational graphic summarising clothing specification content",
    caption: "A tech pack can organise drawings, materials, measurements and construction information, but it does not replace physical sampling or supplier capability review.",
  },
  "how-to-create-a-tech-pack": {
    src: "/services/abaya-2.jpeg",
    alt: "Zameett educational graphic explaining a tech-pack development workflow",
    caption: "A controlled tech-pack workflow moves from design decisions to current technical pages, review records and supplier handoff.",
  },
  "tech-pack-cost": {
    src: "/images/techpack.jpeg",
    alt: "Fashion technical documentation displayed on a tablet beside fabric swatches",
    caption: "The number and complexity of required pages, specifications and editable files help determine a tech-pack quote.",
  },
  "tech-pack-example": {
    src: "/services/abaya-3.jpeg",
    alt: "Garment technical flats, specifications and measurement table",
    caption: "This Zameett reference illustrates how flats, specifications and measurements can be presented together; each real pack remains product-specific.",
  },
  "embroidered-abaya-manufacturing": {
    src: "/images/11.jpeg",
    alt: "Black modest-wear garment with detailed surface embellishment",
    caption: "Visible embellishment should be supported by controlled artwork, placement dimensions, application notes and a relevant physical test.",
  },
  "seamless-repeat-pattern": {
    src: "/portfolio/tala-mahj/tala-lattice-mahjong-mat.webp",
    alt: "Tala lattice textile motif shown in a finished mahjong mat presentation",
    caption: "Client-approved Tala portfolio reference: a repeated lattice motif shown in finished-product context. Production files and private project scope are not disclosed.",
    href: "/portfolio/tala-mahj",
  },
  "placement-print-vs-all-over-print": {
    src: "/services/textile-2.jpeg",
    alt: "Zameett textile artwork graphic with repeat and placement print examples",
    caption: "Artwork route, physical scale and intended garment area should be confirmed before supplier export.",
  },
  "prepare-textile-print-for-production": {
    src: "/services/textile-1.jpeg",
    alt: "Zameett textile print graphic with repeat concepts and production references",
    caption: "A supplier handoff should identify the controlled artwork, physical dimensions, repeat or placement rule, colourway and required export.",
  },
  "bill-of-materials-fashion": {
    src: "/images/14.jpeg",
    alt: "Fashion specification pages displayed on a tablet beside material swatches",
    caption: "A useful bill of materials connects each named component to its specification, colour, supplier status and approval reference.",
  },
  "fashion-technical-flat-drawings": {
    src: "/services/abaya-3.jpeg",
    alt: "Front and back garment flats with detail and measurement information",
    caption: "Technical flats should show the views and call-outs needed to explain the product without fashion-illustration distortion.",
  },
};

const POST_SOURCE_OVERRIDES = {
  // Do not inherit care-labelling links for commercial-planning claims they do
  // not substantiate. Add a source only when it directly supports the article.
  "abaya-size-guide": [
    {
      label: "NIST Guide to the SI — length conversions",
      href: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9",
      note: "The inch-to-centimetre conversion used in the length table. Each brand defines its own garment fit.",
    },
  ],
  "abaya-manufacturing-cost": [],
  "abaya-manufacturer-moq": [],
};

const HERO_REVIEW = {
  "abaya-manufacturing-cost": "needs-owner-asset",
  "private-label-vs-custom-manufacturing": "needs-owner-asset",
  "types-of-garment-samples": "needs-owner-asset",
  "abaya-manufacturer-moq": "needs-owner-asset",
};

const ASSET_TODOS = {
  "abaya-manufacturing-cost": "TODO(owner): supply a permission-cleared abaya costing worksheet or component-level quotation visual with confidential prices removed.",
  "private-label-vs-custom-manufacturing": "TODO(owner): supply a permission-cleared side-by-side visual of the private-label and custom-development routes.",
  "types-of-garment-samples": "TODO(owner): supply stage-labelled, permission-cleared prototype, fit, size-set and pre-production sample photographs.",
  "abaya-manufacturer-moq": "TODO(owner): supply a permission-cleared style-colour-size quantity matrix or production-planning visual.",
};

const EXTRA_CONTEXT_LINKS = {
  "what-is-a-tech-pack": {
    href: "/solutions/editable-fashion-tech-pack-template",
    label: "Compare a reusable editable template with a completed garment tech pack",
  },
};

const CASE_STUDY_TODOS = {
  "Tech Packs & Fashion Development": "TODO(owner): publish a permission-cleared tech-pack case study with the product brief, Zameett scope and redacted deliverable evidence.",
  "Modest Wear & Abaya Manufacturing": "TODO(owner): publish a permission-cleared abaya or modest-wear development case study with verified scope and stage evidence.",
  "Fashion Brand Development & Production": "TODO(owner): publish a permission-cleared collection-development or production-management case study with verified responsibilities and outcomes.",
};

export function getBlogEvidence(post, category) {
  return {
    figure: FIGURES[post.slug] || null,
    sources: Object.hasOwn(POST_SOURCE_OVERRIDES, post.slug)
      ? POST_SOURCE_OVERRIDES[post.slug]
      : BLOG_SOURCE_SETS[category] || [],
    heroReview: HERO_REVIEW[post.slug] || "reviewed",
    assetTodo: ASSET_TODOS[post.slug] || (FIGURES[post.slug]
      ? null
      : `TODO(owner): supply one permission-cleared, topic-specific in-article visual for ${post.title}.`),
    practice: category === "Textile & Print Design"
      ? {
          href: "/portfolio/tala-mahj",
          label: "See the client-approved Tala textile reference",
          note: "The case study demonstrates pattern-led product presentation without expanding the private project scope.",
        }
      : null,
    caseStudyTodo: CASE_STUDY_TODOS[category] || null,
    extraContextLink: EXTRA_CONTEXT_LINKS[post.slug] || null,
  };
}
