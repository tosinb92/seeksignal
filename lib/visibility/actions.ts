import { measureVisibility, type AnswerObservation, type BrandProfile } from "./measure";

export type VisibilityAction = {
  id: string;
  priority: "high" | "medium";
  evidenceClass: "OBSERVED";
  title: string;
  explanation: string;
  nextStep: string;
  verification: string;
  affectedPrompts: string[];
};

/** Convert observed prompt-level gaps into actionable recommendations, without fabricated volume or revenue. */
export function buildVisibilityActionPlan(
  observations: AnswerObservation[],
  brand: BrandProfile,
  competitors: BrandProfile[] = []
) {
  const summary = measureVisibility(observations, brand, competitors);
  const missing = summary.evidence.filter(item => !item.mentioned);
  const displaced = missing.filter(item => item.competitorsMentioned.length > 0);
  const uncited = summary.evidence.filter(item => item.mentioned && !item.brandCited);
  const actions: VisibilityAction[] = [];

  if (displaced.length) {
    actions.push({
      id: "competitor-displacement",
      priority: "high",
      evidenceClass: "OBSERVED",
      title: "Investigate prompts where competitors appear instead",
      explanation: `${displaced.length} tested AI answers mentioned competitors without mentioning your brand.`,
      nextStep: "Review each answer and its cited sources. Create or improve relevant service, comparison and evidence pages based on verifiable customer needs.",
      verification: "Re-run the same prompts on the same providers and markets, then compare brand mention rates.",
      affectedPrompts: [...new Set(displaced.map(item => item.prompt))]
    });
  }
  if (missing.length) {
    actions.push({
      id: "missing-mentions",
      priority: displaced.length ? "medium" : "high",
      evidenceClass: "OBSERVED",
      title: "Improve coverage of buyer questions",
      explanation: `${missing.length} tested AI answers did not mention your brand.`,
      nextStep: "Audit existing pages against the missing buyer questions; add clear, factual answers and independently supportable business information.",
      verification: "Repeat the identical prompt set and compare observed mentions; do not treat one answer as a guaranteed ranking.",
      affectedPrompts: [...new Set(missing.map(item => item.prompt))]
    });
  }
  if (uncited.length && brand.domain) {
    actions.push({
      id: "source-citations",
      priority: "medium",
      evidenceClass: "OBSERVED",
      title: "Review citation opportunities",
      explanation: `${uncited.length} answers mentioned the brand but did not cite its domain in captured citation data.`,
      nextStep: "Inspect cited pages and improve crawlable, original, well-sourced information on your website. Verify whether the provider exposes citations.",
      verification: "Compare captured citation URLs after retesting; absent citation data is not proof that the site was never used.",
      affectedPrompts: [...new Set(uncited.map(item => item.prompt))]
    });
  }
  return {
    ...summary,
    actions,
    measurementLimitations: [
      "Results describe only the supplied captured AI answers, not all searches.",
      "No search volume, conversion value or revenue is inferred.",
      "Citation coverage depends on whether the provider supplies source URLs.",
      "Comparisons require consistent prompts, markets, models and capture periods."
    ]
  };
}
