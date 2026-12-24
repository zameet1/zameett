export const ABAYA_TEMPLATE_PATH = "/resources/abaya-measurement-spec-template";

export const ABAYA_CLUSTER_PAGES = Object.freeze([
  Object.freeze({ path: "/solutions/abaya-tech-pack-designer", label: "Abaya Tech Pack Design", description: "Commercial service for abaya flats, specifications, materials and supplier-ready documentation.", type: "Service" }),
  Object.freeze({ path: "/solutions/abaya-manufacturer-pakistan", label: "Abaya Manufacturing in Pakistan", description: "Project-specific development, sampling and reviewed production support for modest-fashion brands.", type: "Service" }),
  Object.freeze({ path: ABAYA_TEMPLATE_PATH, label: "Free Abaya Measurement Spec Template", description: "Ungated XLSX and print PDF with blank points-of-measure and revision sheets.", type: "Free resource" }),
  Object.freeze({ path: "/blog/abaya-size-guide", label: "Abaya Size Guide for UK Brands", description: "Compare lengths in inches and centimetres and check the fit before publishing a size chart.", type: "Guide" }),
  Object.freeze({ path: "/blog/how-to-create-a-tech-pack-for-abayas", label: "How to Create an Abaya Tech Pack", description: "Page structure, measurement methods, materials, artwork and supplier handoff guidance.", type: "Guide" }),
  Object.freeze({ path: "/blog/abaya-manufacturing-cost", label: "Abaya Manufacturing Cost", description: "How to define, normalise and compare the scope behind an abaya production quote.", type: "Guide" }),
  Object.freeze({ path: "/blog/abaya-manufacturer-moq", label: "Abaya Manufacturer MOQ", description: "How style, colour, size, materials and suppliers shape an order minimum.", type: "Guide" }),
  Object.freeze({ path: "/blog/complete-abaya-manufacturing-process", label: "Complete Abaya Manufacturing Process", description: "The approval path from brief and sampling through controlled production handover.", type: "Guide" }),
  Object.freeze({ path: "/blog/private-label-abaya-manufacturing", label: "Private-Label Abaya Manufacturing", description: "Product, branding, sampling and responsibility decisions for a private-label route.", type: "Guide" }),
]);

export const ABAYA_CLUSTER_PATHS = new Set(ABAYA_CLUSTER_PAGES.map(({ path }) => path));
