import {
  BrainCircuit,
  MessageSquareText,
  Layers,
  Search,
  GitBranch,
  Database,
  FlaskConical,
  Workflow,
  KeyRound,
  ShieldCheck,
  Calculator,
  ChartScatter,
  Globe,
  ChartNoAxesCombined,
  Landmark,
  ChartCandlestick,
  Megaphone,
  MousePointerClick,
} from "lucide-react";

const symbols = {
  brain: BrainCircuit,
  language: MessageSquareText,
  retrieval: Layers,
  search: Search,
  tree: GitBranch,
  database: Database,
  testing: FlaskConical,
  concurrency: Workflow,
  cryptography: KeyRound,
  security: ShieldCheck,
  accounting: Calculator,
  microeconomics: ChartScatter,
  macroeconomics: Globe,
  finance: ChartNoAxesCombined,
  banking: Landmark,
  investment: ChartCandlestick,
  marketing: Megaphone,
  digitalMarketing: MousePointerClick,
};

export type SkillSymbolName = keyof typeof symbols;

export default function SkillSymbol({ name }: { name: SkillSymbolName }) {
  const Symbol = symbols[name];
  return (
    <Symbol
      className="skill-symbol"
      size={36}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}
