/** Evidence-first AI answer measurement. Never substitute generated examples for observed answers. */
export type AnswerObservation = {
  provider: string;
  prompt: string;
  answer: string;
  capturedAt: string;
  sourceUrls?: string[];
  market?: string;
  model?: string;
};
export type BrandProfile = { name: string; aliases?: string[]; domain?: string };
function matchesBrand(answer: string, brand: BrandProfile): boolean {
  return [brand.name, ...(brand.aliases || [])].filter(Boolean).some(name => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^\\p{L}\\p{N}])" + escaped + "($|[^\\p{L}\\p{N}])", "iu").test(answer);
  });
}
export function measureVisibility(observations: AnswerObservation[], brand: BrandProfile, competitors: BrandProfile[] = []) {
  const valid = observations.filter(o => o.provider && o.prompt && o.answer.trim() && !Number.isNaN(Date.parse(o.capturedAt)));
  const byProvider: Record<string, { tested: number; mentioned: number; citations: number }> = {};
  const competitorMentions: Record<string, number> = {};
  const evidence = valid.map(o => {
    const mentioned = matchesBrand(o.answer, brand);
    const citations = (o.sourceUrls || []).filter(url => {
      try { const hostname = new URL(url).hostname.toLowerCase(); return !!brand.domain && (hostname === brand.domain.toLowerCase() || hostname.endsWith("." + brand.domain.toLowerCase())); }
      catch { return false; }
    });
    const key = o.provider.trim().toLowerCase();
    byProvider[key] ||= { tested: 0, mentioned: 0, citations: 0 };
    byProvider[key].tested++;
    if (mentioned) byProvider[key].mentioned++;
    if (citations.length) byProvider[key].citations++;
    const competing = competitors.filter(c => matchesBrand(o.answer, c)).map(c => c.name);
    competing.forEach(name => competitorMentions[name] = (competitorMentions[name] || 0) + 1);
    return { provider: o.provider, model: o.model || null, prompt: o.prompt, capturedAt: o.capturedAt, market: o.market || null, mentioned, brandCited: citations.length > 0, competitorsMentioned: competing, sourceUrls: o.sourceUrls || [] };
  });
  const mentions = evidence.filter(e => e.mentioned).length;
  return {
    evidenceClass: "OBSERVED" as const,
    methodology: "Exact brand/alias mention detection in stored provider responses. This is sample visibility, not population-wide search volume, ranking or a prediction of model behaviour.",
    tested: valid.length,
    mentions,
    visibilityPercent: valid.length ? Math.round(mentions / valid.length * 1000) / 10 : null,
    byProvider,
    competitorMentions,
    evidence,
  };
}
