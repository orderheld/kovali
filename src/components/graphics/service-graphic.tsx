import type { ServiceSlug } from "@/content/types";
import { ProcessExample, TestableRequirementExample, TestLevelsExample } from "./examples";

/**
 * The example graphic of each service: the to-be process for Business Analysis, a requirement
 * made testable for Requirements Engineering, the test levels before go-live for Testmanagement.
 */
export function ServiceGraphic({ slug, className }: { slug: ServiceSlug; className?: string }) {
  switch (slug) {
    case "business-analysis":
      return <ProcessExample className={className} />;
    case "requirements-engineering":
      return <TestableRequirementExample className={className} />;
    case "test-management":
      return <TestLevelsExample className={className} />;
  }
}
