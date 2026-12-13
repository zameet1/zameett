"use client";

import { useSearchParams } from "next/navigation";
import ProjectBriefPanel from "@/components/ProjectBriefPanel";
import { GIGS } from "@/app/services/gigs";
import { SOLUTIONS } from "@/app/solutions/solutions";
import { ABAYA_CLUSTER_PATHS } from "@/data/abayaCluster";
import { getPricingPackage } from "@/data/pricing";

export default function ContactProjectBrief() {
  const searchParams = useSearchParams();
  const requestedPackage = searchParams.get("package") || "";
  const requestedService = searchParams.get("service") || "";
  const requestedSourcePage = searchParams.get("source_page") || "";
  const initialSourcePage = ABAYA_CLUSTER_PATHS.has(requestedSourcePage) ? requestedSourcePage : "";
  const pricingPackage = getPricingPackage(requestedPackage);

  let initialService = "";
  let initialPackageParam = "";

  if (pricingPackage) {
    initialService = pricingPackage.name;
    initialPackageParam = pricingPackage.contactParam;
  } else if (requestedPackage === "production-review") {
    initialService = "Production Review";
    initialPackageParam = "production-review";
  } else if (requestedService) {
    const gig = GIGS.find((item) => item.slug === requestedService);
    const solution = SOLUTIONS.find((item) => item.slug === requestedService);
    initialService = gig?.serviceValue || solution?.contactValue || "";
  }

  return (
    <ProjectBriefPanel
      initialService={initialService}
      initialPackageParam={initialPackageParam}
      initialSourcePage={initialSourcePage}
    />
  );
}
