// pages/index.tsx
"use client";
import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Footer from "@/components/Footer";
import { track } from "@/lib/analytics";
import {
  ChevronRight,
  Sparkles,
  BarChart3,
  LineChart,
  School,
  Briefcase,
  TrendingUp,
  ShieldAlert,
  Calculator,
  ClipboardCheck,
  Users,
  Printer,
  ExternalLink,
  Scale,
  Clock,
  Wallet,
  Globe,
  Mail,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart as RLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart as RBarChart,
  Bar,
  AreaChart as RAreaChart,
  Area,
} from "recharts";

const months = ["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb"];
const liveSkillDemand = [
  { skill: "Python", pct: 34 },{ skill: "Excel", pct: 28 },{ skill: "SQL", pct: 26 },
  { skill: "GenAI", pct: 19 },{ skill: "Figma", pct: 11 },{ skill: "Customer Success", pct: 15 },
  { skill: "Cybersecurity", pct: 17 },
];
const disruptionSeries = months.map((m, i) => ({ month: m, index: 48 + i * 1.2 }));
const trajectoryData = [
  { year: 2021, python: 22, excel: 35, sql: 27, genai: 2 },
  { year: 2022, python: 25, excel: 34, sql: 29, genai: 4 },
  { year: 2023, python: 28, excel: 33, sql: 30, genai: 8 },
  { year: 2024, python: 31, excel: 31, sql: 31, genai: 13 },
  { year: 2025, python: 34, excel: 29, sql: 32, genai: 19 },
];

const PATHS = [
  { id: "data-analyst", title: "Data Analyst (Entry)", baseMonths: 6, baseWeeklyHours: 20, costRange: "€800–€2,000", demand: "High", automationRisk: "Medium", pay: "€2.6–3.4k/mo" },
  { id: "ux-research", title: "UX Research Assistant", baseMonths: 7, baseWeeklyHours: 20, costRange: "€600–€1,800", demand: "Medium", automationRisk: "Low", pay: "€2.4–3.2k/mo" },
  { id: "it-support", title: "IT Support (CompTIA A+)", baseMonths: 4, baseWeeklyHours: 20, costRange: "€400–€1,200", demand: "High", automationRisk: "Low‑Med", pay: "€2.3–3.0k/mo" },
];

const MICRO_TASKS = [
  { id: "data-reasoning", title: "Data reasoning mini‑task", family: "Data/Analytics", estMin: 15, prompt: "You receive a CSV of customer tickets with 'opened_at', 'resolved_at', 'category'. How would you estimate average resolution time and identify categories driving delays? Outline the steps and any pitfalls." },
  { id: "customer-scenario", title: "Customer scenario", family: "Customer Success", estMin: 12, prompt: "A user writes: 'Your app keeps logging me out.' Ask 3 clarifying questions, propose likely causes, and outline a 3‑step resolution in plain language." },
];

const EMERGING_ROLES = [
  { id: "sust-data", title: "Sustainability Data Analyst", trend: "+18% (6mo)", skills: ["Python","Lifecycle analysis","SQL"], microTaskId: "data-reasoning" },
  { id: "product-ops", title: "Product Operations Associate", trend: "+12% (6mo)", skills: ["Process mapping","Stakeholder comms","Analytics"], microTaskId: "customer-scenario" },
  { id: "ai-prompt-qa", title: "AI Prompt QA", trend: "+22% (3mo)", skills: ["GenAI","Testing","Documentation"], microTaskId: "data-reasoning" },
  { id: "cx-analytics", title: "Customer Experience Analyst", trend: "+9% (6mo)", skills: ["Excel","SQL","Journey mapping"], microTaskId: "customer-scenario" },
];

const PROVIDERS = [
  { id: "turing-college", name: "Turing College (EU)", region: "EU", outcomes: { completion: 86, placement: 78, timeToJob: "~3.5 mo" }, cost: "€1,200–€2,400", format: "Online, mentor-led", financing: ["Scholarships","Installments"], link: "#" },
  { id: "leerwerkloket", name: "Leerwerkloket (NL)", region: "NL", outcomes: { completion: null, placement: null, timeToJob: "varies" }, cost: "€0–€200", format: "Local guidance & referrals", financing: ["Public Subsidy","UWV"], link: "#" },
  { id: "uni-cert", name: "University Short Certificates", region: "EU", outcomes: { completion: 75, placement: 62, timeToJob: "~4–6 mo" }, cost: "€600–€1,800", format: "Hybrid", financing: ["Scholarships","Installments"], link: "#" },
];

const STAGES = [
  { id: "highschool", label: "High school / pre-uni", icon: <School className="w-4 h-4" /> },
  { id: "switch-studies", label: "Switching studies", icon: <TrendingUp className="w-4 h-4" /> },
  { id: "quit-study", label: "Quit study → work", icon: <Briefcase className="w-4 h-4" /> },
  { id: "re-educate", label: "Re-educate / reskill", icon: <Sparkles className="w-4 h-4" /> },
];

const seedSuggestions: Record<string, string[]> = {
  highschool: [
    "You mentioned you enjoy visual problem-solving. Interested in trying a 20‑minute UI critique task to test fit for design-related roles?",
    "Based on your science interests + volunteering, here are 3 role families to explore: Environmental Tech, Health Tech Ops, and Data‑enabled Public Policy.",
  ],
  "switch-studies": [
    "Your psychology coursework + Python hobby suggests UX research or behavioral data roles. Want a 15‑minute micro‑task to gauge fit?",
    "These minors/certificates can bridge you in 4–8 months: Research Methods for UX, Applied Stats, and Intro to SQL.",
  ],
  "quit-study": [
    "Prefer paid learning? Consider apprenticeships or learn‑and‑earn tracks matching your constraints (≤20 min commute, part‑time).",
    "We found 3 entry pathways that don’t require a degree: Customer Success Associate, IT Support (with CompTIA A+), and Field Operations Trainee.",
  ],
  "re-educate": [
    "Your experience + interests map to these skill bridges: Project → Product Ops, QA → Test Automation, Retail → CX Analytics.",
    "We can match you to short programs (4–12 months) from vetted providers and show outcome stats + funding options.",
  ],
};

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-2xl border px-3 py-1 text-xs font-medium shadow-sm bg-white/60">{children}</span>;
}

export default function SkillsPath() {
  const [stage, setStage] = useState("re-educate");
  const [chat, setChat] = useState<{ role: "user" | "ai"; text: string }[]>([{ role: "ai", text: "Welcome! Tell me what you’re considering and what constraints you have (time, budget, location)." }]);
  const [msg, setMsg] = useState("");
  const [risk, setRisk] = useState([50]);
  const [region, setRegion] = useState("NL");
  const [hoursPerWeek, setHoursPerWeek] = useState([12]);
  const [monthlyBudget, setMonthlyBudget] = useState([250]);
  const [selectedPathIds, setSelectedPathIds] = useState(["data-analyst", "it-support"]);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [evidenceScore, setEvidenceScore] = useState(0);
  const [taskModal, setTaskModal] = useState<{ open: boolean; taskId: string | null }>({ open: false, taskId: null });
  const [counsellorMode, setCounsellorMode] = useState(false);
  const [actionNotes, setActionNotes] = useState("");
  const [intlMode, setIntlMode] = useState(false);
  const [originCountry, setOriginCountry] = useState("Non‑EU");
  const [visaStatus, setVisaStatus] = useState("EU/EEA citizen");
  const [degreeTitle, setDegreeTitle] = useState("");
  const [filterScholarships, setFilterScholarships] = useState(false);
  const [filterSubsidy, setFilterSubsidy] = useState(false);
  const [digestEmail, setDigestEmail] = useState("");
  const [digestEnabled, setDigestEnabled] = useState(false);

  // New: subscription UI state
  const [subLoading, setSubLoading] = useState(false);
  const [digestStatus, setDigestStatus] = useState<string>("");

  const [apiStatus, setApiStatus] = useState<'ok' | 'stale' | 'offline'>('stale');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);
  const [liveData, setLiveData] = useState(liveSkillDemand);
  const [trajectorySeries, setTrajectorySeries] = useState(trajectoryData);
  const [disruptionData, setDisruptionData] = useState(disruptionSeries);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [skillsRes, trajRes, disRes] = await Promise.allSettled([
        fetch(`/api/skills/live?region=${region}`),
        fetch(`/api/skills/trajectory?months=36&region=${region}`),
        fetch(`/api/skills/disruption?region=${region}`),
      ]);
      let updated = false;
      if (skillsRes.status === 'fulfilled' && skillsRes.value.ok) { const body = await skillsRes.value.json(); if (Array.isArray(body?.data)) { setLiveData(body.data); updated = true; } }
      if (trajRes.status === 'fulfilled' && trajRes.value.ok) { const body = await trajRes.value.json(); if (Array.isArray(body?.data)) { setTrajectorySeries(body.data); updated = true; } }
      if (disRes.status === 'fulfilled' && disRes.value.ok) { const body = await disRes.value.json(); if (Array.isArray(body?.data)) { setDisruptionData(body.data); updated = true; } }
      if (updated) { setApiStatus('ok'); setLastUpdated(new Date()); } else { setApiStatus('stale'); }
    } catch (e) { setApiStatus('offline'); } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, [region]);

  // Debounced analytics for sliders
  useEffect(() => {
    const t = setTimeout(() => { try { track("Risk Adjust", { risk: risk[0] }); } catch {} }, 600);
    return () => clearTimeout(t);
  }, [risk]);
  useEffect(() => {
    const t = setTimeout(() => { try { track("Hours Adjust", { hours: hoursPerWeek[0] }); } catch {} }, 600);
    return () => clearTimeout(t);
  }, [hoursPerWeek]);
  useEffect(() => {
    const t = setTimeout(() => { try { track("Budget Adjust", { budget: monthlyBudget[0] }); } catch {} }, 600);
    return () => clearTimeout(t);
  }, [monthlyBudget]);


  // New: subscribe handler
  const subscribe = async () => {
    if (!digestEnabled || !digestEmail.includes("@") || subLoading) return;
    setSubLoading(true);
    setDigestStatus("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: digestEmail, source: "digest" }),
      });
      let msg = "Subscribed!";
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        msg = j?.error || "Subscription failed";
      } else {
        try { track("Subscribe Digest", { domain: digestEmail.split("@")[1] }); } catch {}
        setDigestEmail("");
      }
      setDigestStatus(msg);
    } catch (e) {
      setDigestStatus("Network error");
    } finally {
      setSubLoading(false);
    }
  };

  const onSend = () => {
    if (!msg.trim()) return;
    const next = [...chat, { role: "user" as const, text: msg.trim() }];
    const seeds = seedSuggestions[stage];
    const suggestion = seeds?.[Math.floor(Math.random() * seeds.length)] ?? "Let’s map your skills to live demand and create 2–3 path options.";
    next.push({ role: "ai", text: suggestion }); setChat(next); try { track("Chat Send", { len: msg.trim().length, stage }); } catch {} setMsg("");
  };

  const chips = useMemo(() => ["Analytical","Hands-on","People-facing","Creative","Outdoors","Remote-friendly","Impact-driven"], []);
  const togglePath = (id: string) => setSelectedPathIds((prev) => { const selected = prev.includes(id); const next = selected ? prev.filter((x) => x !== id) : [...prev, id]; try { track("Compare Path Toggle", { id, selected: !selected }); } catch {} return next; });
  const adjustedMonths = (baseMonths: number, baseWeeklyHours: number) => { const hrs = Math.max(4, hoursPerWeek[0] || 0); return Math.max(1, Math.ceil((baseMonths * baseWeeklyHours) / hrs)); };
  const startTask = (taskId: string) => setTaskModal({ open: true, taskId });
  const submitTask = () => { if (!taskModal.taskId) return; setCompletedTasks((prev)=> prev.includes(taskModal.taskId!)?prev:[...prev,taskModal.taskId!]); setEvidenceScore((s)=>Math.min(100,s+50)); setTaskModal({ open:false, taskId:null }); };

  const selectedPaths = PATHS.filter((p) => selectedPathIds.includes(p.id));
  const parseMin = (s: string) => { const nums = s.replace(/[^0-9–-]/g,"").split(/[–-]/).map((n)=>parseInt(n||"0")); return nums.length? Math.min(...nums):0; };

  const visibleProviders = useMemo(() => {
    return PROVIDERS.filter((p) => {
      if (filterScholarships && !p.financing.includes("Scholarships")) return false;
      if (filterSubsidy && !p.financing.some((f) => /Subsidy|UWV|Public/i.test(f))) return false;
      if (monthlyBudget[0] > 0 && parseMin(p.cost) > monthlyBudget[0] * 2) return false;
      if (intlMode && p.region && !["EU","NL"].includes(p.region)) return false;
      return true;
    });
  }, [filterScholarships, filterSubsidy, monthlyBudget, intlMode]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid gap-6">
        <div className="flex items-center justify-between">
          <motion.h1 layout className="text-2xl md:text-4xl font-bold tracking-tight">
            SkillsPath <span className="text-slate-500 text-lg md:text-2xl">— find your next step</span>
          </motion.h1>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="rounded-2xl">Beta</Badge>
            <Pill><BarChart3 className="w-4 h-4 mr-1" /> Live skills</Pill>
            <Pill><ShieldAlert className="w-4 h-4 mr-1" /> Risk model</Pill>
          </div>
        </div>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-wrap gap-2 md:gap-3">
              {STAGES.map((s) => (
                <Button key={s.id} variant={stage === s.id ? "default" : "secondary"} className="rounded-2xl" onClick={() => { setStage(s.id); try { track("Stage Change", { stage: s.id }); } catch {} }}>
                  <span className="mr-2">{s.icon}</span>{s.label}
                </Button>
              ))}
              <div className="ml-auto flex gap-2 items-center">
                <Select value={region} onValueChange={(v) => { setRegion(v); try { track("Region Change", { region: v }); } catch {} }}>
                  <SelectTrigger className="w-[160px] rounded-2xl"><SelectValue placeholder="Region" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NL">Netherlands (NL)</SelectItem>
                    <SelectItem value="EU">European Union (EU)</SelectItem>
                    <SelectItem value="US">United States (US)</SelectItem>
                  </SelectContent>
                </Select>
                <div className="hidden md:flex items-center gap-3">
                  <span className="text-xs text-slate-600">Risk tolerance</span>
                  <Slider value={risk} onValueChange={setRisk} className="w-40" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600"><Globe className="w-4 h-4" /> International / Immigrant mode</div>
              <div className="flex items-center gap-2">
                <Label htmlFor="intl" className="text-xs text-slate-600">Enable</Label>
                <Switch id="intl" checked={intlMode} onCheckedChange={(c) => { const v = !!c; setIntlMode(v); try { track(v ? "Intl Enabled" : "Intl Disabled"); } catch {} }} />
              </div>
            </div>
            {intlMode && (
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs text-slate-600">Origin</Label>
                  <Select value={originCountry} onValueChange={(v) => { setOriginCountry(v); try { track("Intl Origin Change", { origin: v }); } catch {} }}>
                    <SelectTrigger className="rounded-2xl"><SelectValue placeholder="Origin" /></SelectTrigger>
                    <SelectContent><SelectItem value="EU">EU/EEA</SelectItem><SelectItem value="Non‑EU">Non‑EU</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-slate-600">Work rights / visa</Label>
                  <Select value={visaStatus} onValueChange={(v) => { setVisaStatus(v); try { track("Visa Change", { visa: v }); } catch {} }}>
                    <SelectTrigger className="rounded-2xl"><SelectValue placeholder="Visa" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EU/EEA citizen">EU/EEA citizen</SelectItem>
                      <SelectItem value="Student visa">Student visa</SelectItem>
                      <SelectItem value="Orientation year (zoekjaar)">Orientation year (zoekjaar)</SelectItem>
                      <SelectItem value="Other / none">Other / none</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-slate-600">Highest credential</Label>
                  <Input placeholder="e.g., Bachelor of Engineering (India)" value={degreeTitle} onChange={(e) => setDegreeTitle(e.target.value)} onBlur={() => { if (degreeTitle.trim()) { try { track("Degree Entered", { degree: degreeTitle.trim() }); } catch {} } }} className="rounded-2xl" />
                </div>
                <div className="md:col-span-3 text-xs text-slate-600 bg-white/60 rounded-xl p-3">
                  <div className="mb-1 font-medium text-slate-700">Credential translation (indicative)</div>
                  <div>{degreeTitle.toLowerCase().includes("master") ? "Likely NLQF 7 (Master)." : degreeTitle.toLowerCase().includes("bachelor") ? "Likely NLQF 6 (Bachelor)." : "Enter your degree to see an indicative NLQF level (non-binding)."} Check official evaluation via Nuffic.</div>
                </div>
                <div className="md:col-span-3 flex flex-wrap items-center gap-2">
                  <Button variant="outline" className="rounded-2xl" onClick={() => { try { track("External Link", { target: "Nuffic" }); } catch {} }}><ExternalLink className="w-4 h-4 mr-1" /> Nuffic credential evaluation</Button>
                  <Button variant="outline" className="rounded-2xl" onClick={() => { try { track("External Link", { target: "IND" }); } catch {} }}><ExternalLink className="w-4 h-4 mr-1" /> IND work-rights info</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-5 gap-6">
          <Card className="md:col-span-3 rounded-2xl shadow-sm">
            <CardContent className="p-0">
              <div className="p-4 border-b flex items-center gap-2"><Sparkles className="w-4 h-4" /><span className="text-sm text-slate-600">Conversational guide</span></div>
              <div className="h-[360px] overflow-y-auto p-4 space-y-3">
                {chat.map((c, idx) => (
                  <div key={idx} className={`max-w-[85%] ${c.role === "user" ? "ml-auto" : ""}`}>
                    <div className={`px-3 py-2 rounded-2xl shadow-sm ${c.role === "user" ? "bg-slate-900 text-white" : "bg-white"}`}>{c.text}</div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t flex gap-2">
                <Input placeholder="Type your message..." value={msg} onChange={(e) => setMsg(e.target.value)} className="rounded-2xl" />
                <Button onClick={onSend} className="rounded-2xl">Send <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-2 grid gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4">
                <div className="text-sm text-slate-600 mb-2">What energizes you?</div>
                <div className="flex flex-wrap gap-2">
                  {["Analytical","Hands-on","People-facing","Creative","Outdoors","Remote-friendly","Impact-driven"].map((t) => (
                    <Button key={t} variant="outline" size="sm" className="rounded-2xl" onClick={() => { try { track("Energizer Click", { label: t }); } catch {} }}>{t}</Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-600"><TrendingUp className="w-4 h-4" /> Suggested next steps</div>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>Try a 15‑min micro‑task for <b>Data-enabled roles</b> (est. completion: today).</li>
                  <li>Enroll in a <b>skills bridge</b> (4–12 months) with outcome stats.</li>
                  <li>Shadow day via local <b>Leerwerkloket</b> or partner network.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-600">Data:</span>
            <Badge className="rounded-2xl">{apiStatus === 'ok' ? 'Fresh' : apiStatus === 'stale' ? 'Cached' : 'Offline fallback'}</Badge>
            <span className="text-slate-600">Last updated: {lastUpdated ? lastUpdated.toLocaleString() : '—'}</span>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" variant="outline" className="rounded-2xl" onClick={() => { try { track("Refresh Data", { region, status: apiStatus }); } catch {} ; fetchData(); }} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh data'}</Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="live" className="w-full" onValueChange={(v) => { try { track("Tab Change", { tab: v }); } catch {} }}>
          <TabsList className="rounded-2xl">
            <TabsTrigger value="live">Live hiring skills</TabsTrigger>
            <TabsTrigger value="trajectories">Past skill trajectories</TabsTrigger>
            <TabsTrigger value="disruption">Skill disruption index</TabsTrigger>
          </TabsList>
          <TabsContent value="live" className="mt-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600"><BarChart3 className="w-4 h-4" /> Share of postings mentioning skill (mock %)</div>
                  <div className="flex items-center gap-2">
                    <Badge className="rounded-2xl">{apiStatus === 'ok' ? 'Fresh' : apiStatus === 'stale' ? 'Cached' : 'Offline'}</Badge>
                    <span className="text-xs text-slate-500">{lastUpdated ? lastUpdated.toLocaleTimeString() : '—'}</span>
                  </div>
                </div>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RBarChart data={liveData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="skill" /><YAxis /><Tooltip /><Legend />
                      <Bar dataKey="pct" name="% of postings" />
                    </RBarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trajectories" className="mt-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600"><LineChart className="w-4 h-4" /> Skill mentions over time (mock)</div>
                  <div className="flex items-center gap-2">
                    <Badge className="rounded-2xl">{apiStatus === 'ok' ? 'Fresh' : apiStatus === 'stale' ? 'Cached' : 'Offline'}</Badge>
                    <span className="text-xs text-slate-500">{lastUpdated ? lastUpdated.toLocaleTimeString() : '—'}</span>
                  </div>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RLineChart data={trajectorySeries}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" /><YAxis /><Tooltip /><Legend />
                      <Line type="monotone" dataKey="python" name="Python" />
                      <Line type="monotone" dataKey="excel" name="Excel" />
                      <Line type="monotone" dataKey="sql" name="SQL" />
                      <Line type="monotone" dataKey="genai" name="GenAI" />
                    </RLineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="disruption" className="mt-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600"><ShieldAlert className="w-4 h-4" /> Skill disruption index (mock Lightcast/WEF‑style)</div>
                  <div className="flex items-center gap-2">
                    <Badge className="rounded-2xl">{apiStatus === 'ok' ? 'Fresh' : apiStatus === 'stale' ? 'Cached' : 'Offline'}</Badge>
                    <span className="text-xs text-slate-500">{lastUpdated ? lastUpdated.toLocaleTimeString() : '—'}</span>
                  </div>
                </div>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RAreaChart data={disruptionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" /><YAxis /><Tooltip /><Legend />
                      <Area type="monotone" dataKey="index" name="Disruption index" />
                    </RAreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600"><Sparkles className="w-4 h-4" /> Emerging roles in {region}</div>
              <Pill>Focus: new & hybrid jobs</Pill>
            </div>
            <div className="grid md:grid-cols-4 gap-4">
              {EMERGING_ROLES.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl border bg-white/60 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{r.title}</div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full border bg-white">{r.trend}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {r.skills.map((s) => (<span key={s} className="text-[10px] px-2 py-0.5 rounded-full border">{s}</span>))}
                  </div>
                  <div className="pt-1"><Button size="sm" className="rounded-2xl w-full" onClick={() => { startTask(r.microTaskId); try { track("Start Micro Task", { id: r.microTaskId }); } catch {} }}>Try a 15‑min task</Button></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600"><Mail className="w-4 h-4" /> Weekly Emerging Roles digest</div>
              <div className="flex items-center gap-2">
                <Label htmlFor="digest" className="text-xs text-slate-600">Enable</Label>
                <Switch id="digest" checked={digestEnabled} onCheckedChange={(c) => { const v = !!c; setDigestEnabled(v); try { track(v ? "Digest Enabled" : "Digest Disabled"); } catch {} }} />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Input placeholder="your@email" value={digestEmail} onChange={(e) => setDigestEmail(e.target.value)} className="rounded-2xl" />
                <Button className="rounded-2xl" onClick={subscribe} disabled={!digestEnabled || !digestEmail.includes("@") || subLoading}>
                  {subLoading ? "Subscribing…" : "Subscribe"}
                </Button>
              </div>
              <div className="text-xs text-slate-600">Preview shows top roles for your region & interests. Unsubscribe anytime.</div>
              {digestStatus && (<div className="text-xs text-slate-700 col-span-2">{digestStatus}</div>)}
            </div>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              {EMERGING_ROLES.slice(0, 3).map((r) => (
                <div key={r.id} className="p-3 rounded-xl border bg-white/60">
                  <div className="font-medium mb-1">{r.title}</div>
                  <div className="text-xs text-slate-600">Trend: {r.trend} • includes {r.skills.slice(0, 2).join(", ")}…</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600"><Scale className="w-4 h-4" /> Path Compare</div>
              <div className="flex items-center gap-2">
                <Badge className="rounded-2xl">Plus</Badge>
                <Button variant="outline" size="sm" className="rounded-2xl" disabled>Export comparison</Button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {PATHS.map((p) => (
                <div key={p.id} className="p-4 rounded-2xl border bg-white/60 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{p.title}</div>
                    <Checkbox checked={selectedPathIds.includes(p.id)} onCheckedChange={() => togglePath(p.id)} />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-slate-700">
                    <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {p.baseMonths} mo (base)</div>
                    <div className="flex items-center gap-1"><Calculator className="w-4 h-4" /> {adjustedMonths(p.baseMonths, p.baseWeeklyHours)} mo (your pace)</div>
                    <div className="flex items-center gap-1"><Wallet className="w-4 h-4" /> {p.costRange}</div>
                    <div className="flex items-center gap-1"><TrendingUp className="w-4 h-4" /> Demand: {p.demand}</div>
                    <div className="flex items-center gap-1"><ShieldAlert className="w-4 h-4" /> Risk: {p.automationRisk}</div>
                    <div className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> Pay: {p.pay}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm text-slate-600"><Calculator className="w-4 h-4" /> What‑If Simulator</div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm text-slate-600">Hours per week for learning</Label>
                  <Slider value={hoursPerWeek} onValueChange={setHoursPerWeek} min={4} max={40} step={1} className="mt-2" />
                  <div className="text-xs text-slate-600 mt-1">{hoursPerWeek[0]} hrs/week</div>
                </div>
                <div>
                  <Label className="text-sm text-slate-600">Monthly budget (learning)</Label>
                  <Slider value={monthlyBudget} onValueChange={setMonthlyBudget} min={0} max={1000} step={50} className="mt-2" />
                  <div className="text-xs text-slate-600 mt-1">€{monthlyBudget[0]}</div>
                </div>
              </div>
              <div className="space-y-3">
                {selectedPaths.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl border bg-white/60">
                    <div className="font-medium mb-1">{p.title}</div>
                    <div className="text-sm text-slate-700">Expected timeline at your pace: <b>{adjustedMonths(p.baseMonths, p.baseWeeklyHours)} months</b></div>
                    <div className="text-xs text-slate-600">Budget fit: {monthlyBudget[0] >= Math.min(...p.costRange.replace(/[^0-9–-]/g, "").split(/[–-]/).map((n) => parseInt(n || "0"))) ? "OK" : "Tight"}</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-4">
            <div className="flex items-centered gap-2 text-sm text-slate-600"><ClipboardCheck className="w-4 h-4" /> Micro‑Tasks</div>
            <div className="grid md:grid-cols-2 gap-4">
              {MICRO_TASKS.map((t) => (
                <div key={t.id} className="p-4 rounded-2xl border bg-white/60 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <div><div className="font-medium">{t.title}</div><div className="text-xs text-slate-600">{t.family} • {t.estMin} min</div></div>
                    <Button size="sm" className="rounded-2xl" onClick={() => { setTaskModal({ open: !taskModal.open || taskModal.taskId !== t.id, taskId: t.id }); try { track("Start Micro Task", { id: t.id }); } catch {} }}>
                      {taskModal.open && taskModal.taskId === t.id ? "Hide" : "Start"}
                    </Button>
                  </div>
                  {taskModal.open && taskModal.taskId === t.id && (
                    <div className="space-y-2">
                      <div className="text-sm text-slate-700">{t.prompt}</div>
                      <Textarea placeholder="Type your response here…" className="min-h-[120px]" />
                      <div className="flex gap-2">
                        <Button size="sm" className="rounded-2xl" onClick={() => { submitTask(); try { track("Submit Micro Task", { id: t.id }); } catch {} }}>Submit</Button>
                        <Button size="sm" variant="ghost" className="rounded-2xl" onClick={() => setTaskModal({ open: false, taskId: null })}>Cancel</Button>
                      </div>
                    </div>
                  )}
                  {!taskModal.open && completedTasks.includes(t.id) && (<div className="text-sm text-green-700">Submitted ✔</div>)}
                </div>
              ))}
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Skill evidence score</div>
              <Progress value={evidenceScore} className="h-2" />
              <div className="mt-2 flex items-center gap-2">
                <Badge className="rounded-2xl">Plus</Badge>
                <Button variant="outline" size="sm" className="rounded-2xl">Unlock more micro‑tasks</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 md:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600"><School className="w-4 h-4" /> Vetted re‑education providers</div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Checkbox id="scholar" checked={filterScholarships} onCheckedChange={() => { const v = !filterScholarships; setFilterScholarships(v); try { track(v ? "Filter Scholarships On" : "Filter Scholarships Off"); } catch {} }} />
                  <Label htmlFor="scholar" className="text-xs text-slate-600">Scholarships only</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="subs" checked={filterSubsidy} onCheckedChange={() => { const v = !filterSubsidy; setFilterSubsidy(v); try { track(v ? "Filter Subsidy On" : "Filter Subsidy Off"); } catch {} }} />
                  <Label htmlFor="subs" className="text-xs text-slate-600">Public subsidy/UWV only</Label>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-600 -mt-2">Uses your region and budget from above to filter. Outcome stats are indicative for the mock.</div>
            <div className="grid md:grid-cols-3 gap-4">
              {visibleProviders.map((p) => (
                <div key={p.id} className="p-4 rounded-2xl border bg-white/60 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{p.name}</div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full border">{p.region}</span>
                  </div>
                  <div className="text-xs text-slate-600">{p.format}</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="p-2 rounded-xl bg-white/70 border text-center">
                      <div className="text-[10px] text-slate-500">Completion</div>
                      <div className="font-medium">{p.outcomes.completion ?? "–"}%</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/70 border text-center">
                      <div className="text-[10px] text-slate-500">Placement</div>
                      <div className="font-medium">{p.outcomes.placement ?? "–"}%</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/70 border text-center">
                      <div className="text-[10px] text-slate-500">Time‑to‑job</div>
                      <div className="font-medium">{p.outcomes.timeToJob}</div>
                    </div>
                  </div>
                  <div className="text-sm"><b>Cost:</b> {p.cost}</div>
                  <div className="flex flex-wrap gap-2">
                    {p.financing.map((f: string) => (<span key={f} className="text-[10px] px-2 py-0.5 rounded-full border">{f}</span>))}
                  </div>
                  <div className="pt-1"><Button variant="outline" size="sm" className="rounded-2xl w-full" onClick={() => { try { track("Visit Provider", { id: p.id, name: p.name }); } catch {} if (p.link && p.link !== "#") { window.open(p.link, "_blank", "noopener,noreferrer"); } }}><ExternalLink className="w-4 h-4 mr-1" /> Visit provider</Button></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
