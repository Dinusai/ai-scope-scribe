import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, FileText, DollarSign, Cpu, Monitor, Zap, Clock, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TechStackBadge } from "./TechStackBadge";
import { TECH_STACKS, USD_TO_INR, type Proposal, type Timeline, type Currency } from "@/lib/types";
import { generateProposal } from "@/lib/proposal-generator";
import { saveProposal } from "@/lib/storage";

interface ProposalFormProps {
  onGenerated: (proposal: Proposal) => void;
}

export function ProposalForm({ onGenerated }: ProposalFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectSize, setProjectSize] = useState<"small" | "medium" | "large" | "enterprise">("medium");
  const [projectType, setProjectType] = useState<"software" | "hardware" | "both">("software");
  const [timeline, setTimeline] = useState<Timeline>("standard");
  const [customWeeks, setCustomWeeks] = useState("");
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleTech = (tech: string) => {
    setSelectedTech(prev => prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]);
  };

  const handleGenerate = async () => {
    if (!title || !description || !budget) return;
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1500));
    const budgetNum = Number(budget) || 0;
    const budgetUSD = currency === "USD" ? budgetNum : Math.round(budgetNum / USD_TO_INR);
    const proposal = generateProposal(title, description, projectSize, projectType, selectedTech, budgetUSD, timeline, customWeeks ? Number(customWeeks) : undefined);
    saveProposal(proposal);
    setIsGenerating(false);
    onGenerated(proposal);
  };

  const budgetNum = Number(budget) || 0;
  const convertedAmount = currency === "USD"
    ? Math.round(budgetNum * USD_TO_INR)
    : Math.round(budgetNum / USD_TO_INR);
  const convertedLabel = currency === "USD" ? `≈ ₹${convertedAmount.toLocaleString()} INR` : `≈ $${convertedAmount.toLocaleString()} USD`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="p-3 rounded-xl bg-primary/10 glow-shadow"
        >
          <Sparkles className="h-6 w-6 text-primary" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">New Proposal</h2>
          <p className="text-sm text-muted-foreground">Describe your project and let AI handle the rest</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Project Title</label>
          <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., E-commerce Platform" className="bg-secondary border-border" />
          <p className="text-xs text-muted-foreground mt-1">✨ Auto-corrects common spelling mistakes</p>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Project Description</label>
          <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe what you want to build in detail — features, users, goals..." rows={4} className="bg-secondary border-border" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Project Size</label>
            <Select value={projectSize} onValueChange={v => setProjectSize(v as typeof projectSize)}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="small">🟢 Small</SelectItem>
                <SelectItem value="medium">🟡 Medium</SelectItem>
                <SelectItem value="large">🟠 Large</SelectItem>
                <SelectItem value="enterprise">🔴 Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Project Type</label>
            <Select value={projectType} onValueChange={v => setProjectType(v as typeof projectType)}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="software"><Monitor className="inline h-3.5 w-3.5 mr-1" />Software</SelectItem>
                <SelectItem value="hardware"><Cpu className="inline h-3.5 w-3.5 mr-1" />Hardware</SelectItem>
                <SelectItem value="both"><Zap className="inline h-3.5 w-3.5 mr-1" />Both</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-primary" /> Timeline
          </label>
          <Select value={timeline} onValueChange={v => setTimeline(v as Timeline)}>
            <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="urgent">🔥 Urgent (ASAP — premium rates)</SelectItem>
              <SelectItem value="standard">⏱️ Standard (recommended timeline)</SelectItem>
              <SelectItem value="relaxed">🌿 Relaxed (flexible, cost-effective)</SelectItem>
              <SelectItem value="custom">📅 Custom (specify weeks)</SelectItem>
            </SelectContent>
          </Select>
          {timeline === "custom" && (
            <Input
              type="number"
              value={customWeeks}
              onChange={e => setCustomWeeks(e.target.value)}
              placeholder="Number of weeks"
              className="mt-2 bg-secondary border-border"
            />
          )}
          <p className="text-xs text-muted-foreground mt-1">
            {timeline === "urgent" && "⚡ Rush delivery — expect 1.5× premium on pricing"}
            {timeline === "standard" && "📋 Recommended timeline based on project size"}
            {timeline === "relaxed" && "💰 Extended timeline may reduce costs by ~15%"}
            {timeline === "custom" && "📅 Enter your preferred number of weeks"}
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Budget</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              {currency === "USD" ? (
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              ) : (
                <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              )}
              <Input type="number" value={budget} onChange={e => setBudget(e.target.value)} placeholder={currency === "USD" ? "5000" : "400000"} className="pl-10 bg-secondary border-border" />
            </div>
            <Select value={currency} onValueChange={v => setCurrency(v as Currency)}>
              <SelectTrigger className="w-[100px] bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">$ USD</SelectItem>
                <SelectItem value="INR">₹ INR</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {budgetNum > 0 && (
            <p className="text-xs text-muted-foreground mt-1">{convertedLabel} • 💡 AI will adjust based on project complexity</p>
          )}
          {!budgetNum && <p className="text-xs text-muted-foreground mt-1">💡 AI will adjust based on project complexity</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Tech Stack (click to learn more)</label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(TECH_STACKS).map(tech => (
              <TechStackBadge key={tech} name={tech} selected={selectedTech.includes(tech)} onToggle={() => toggleTech(tech)} />
            ))}
          </div>
        </div>
      </div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={handleGenerate}
          disabled={!title || !description || !budget || isGenerating}
          className="w-full bg-primary text-primary-foreground font-semibold text-base py-6 glow-shadow gap-2"
        >
          {isGenerating ? (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <Sparkles className="h-5 w-5" />
            </motion.div>
          ) : (
            <FileText className="h-5 w-5" />
          )}
          {isGenerating ? "Generating..." : "Generate Proposal"}
        </Button>
      </motion.div>
    </motion.div>
  );
}
