import { SKILL_SYNONYMS, SKILL_LABELS, SkillKey } from "./skills-taxonomy";

export type SkillCount = { key: SkillKey; label: string; count: number };

export function extractSkillsFromText(text: string): SkillCount[] {
  const hay = ` ${text.toLowerCase()} `;
  const results: SkillCount[] = [];
  (Object.keys(SKILL_SYNONYMS) as SkillKey[]).forEach((k) => {
    const arr = SKILL_SYNONYMS[k];
    let hit = 0;
    for (const needle of arr) {
      if (hay.includes(needle)) { hit = 1; break; }
    }
    if (hit) results.push({ key: k, label: SKILL_LABELS[k], count: 1 });
  });
  return results;
}

export function aggregateSkillCounts(texts: string[]): Record<SkillKey, number> {
  const agg: any = { python:0, excel:0, sql:0, genai:0, figma:0, customer_success:0, cybersecurity:0 };
  for (const t of texts) {
    const found = extractSkillsFromText(t);
    for (const f of found) agg[f.key] += 1;
  }
  return agg;
}

export function toSharePercentages(agg: Record<SkillKey, number>, total: number) {
  return (Object.keys(agg) as SkillKey[]).map((k) => ({
    skill: SKILL_LABELS[k], key: k, pct: total ? Math.round((agg[k] / total) * 100) : 0
  }));
}
