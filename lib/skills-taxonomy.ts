export type SkillKey =
  | "python"
  | "excel"
  | "sql"
  | "genai"
  | "figma"
  | "customer_success"
  | "cybersecurity";

export const SKILL_LABELS: Record<SkillKey, string> = {
  python: "Python",
  excel: "Excel",
  sql: "SQL",
  genai: "GenAI",
  figma: "Figma",
  customer_success: "Customer Success",
  cybersecurity: "Cybersecurity",
};

// Very small starter synonyms; expand as you go or swap for ESCO
export const SKILL_SYNONYMS: Record<SkillKey, string[]> = {
  python: [" python ", " pandas ", " numpy ", " scikit ", " jupyter ", " pydata "],
  excel: [" excel ", " spreadsheet ", " vlookup ", " pivottable ", " pivot table "],
  sql: [" sql ", " postgres ", " mysql ", " t-sql ", " tsql ", " snowflake ", " bigquery "],
  genai: [" generative ai ", " gpt ", " llm ", " chatgpt ", " prompt engineering ", " rlhf "],
  figma: [" figma ", " figjam ", " auto layout "],
  customer_success: [" customer success ", " csat ", " nps ", " crm ", " helpdesk ", " zendesk ", " intercom "],
  cybersecurity: [" cybersecurity ", " infosec ", " soc analyst ", " siem ", " splunk "],
};
