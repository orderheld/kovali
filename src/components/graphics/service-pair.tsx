import type { ServiceSlug } from "@/content/types";
import {
  DecisionExample,
  ProcessExample,
  RequirementExample,
  TestableRequirementExample,
  TestLevelsExample,
  TestRunExample,
} from "./examples";

/**
 * Two example graphics per service page, side by side from lg: the to-be process and the variant
 * decision (Business Analysis), a user story and a requirement made testable (Requirements
 * Engineering), an acceptance test run and the test levels before go-live (Testmanagement).
 */
export function ServiceGraphicPair({ slug }: { slug: ServiceSlug }) {
  const [first, second] =
    slug === "business-analysis"
      ? [<ProcessExample key="a" />, <DecisionExample key="b" />]
      : slug === "requirements-engineering"
        ? [<RequirementExample key="a" />, <TestableRequirementExample key="b" />]
        : [<TestRunExample key="a" />, <TestLevelsExample key="b" />];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-12">
      <div className="mx-auto flex w-full min-w-0 max-w-[34rem] flex-col [&>figure]:flex-1">{first}</div>
      <div className="mx-auto flex w-full min-w-0 max-w-[34rem] flex-col [&>figure]:flex-1">{second}</div>
    </div>
  );
}
