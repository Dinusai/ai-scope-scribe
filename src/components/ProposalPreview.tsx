import { motion } from "framer-motion";
import { Download, ArrowLeft, FileText, DollarSign, Scale, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Proposal } from "@/lib/types";
import { exportProposalAsPDF } from "@/lib/pdf-export";

interface ProposalPreviewProps {
  proposal: Proposal;
  onBack: () => void;
}

export function ProposalPreview({ proposal, onBack }: ProposalPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to form
        </button>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button onClick={() => exportProposalAsPDF(proposal)} className="bg-primary text-primary-foreground gap-2 glow-shadow">
            <Download className="h-4 w-4" /> Export PDF
          </Button>
        </motion.div>
      </div>

      <div className="glass-card rounded-xl p-6 card-shadow">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-display font-bold text-foreground">{proposal.title}</h2>
            <p className="text-xs text-muted-foreground">
              {proposal.projectType.toUpperCase()} • {proposal.projectSize.toUpperCase()} •{" "}
              ${proposal.budgetUSD?.toLocaleString() ?? "N/A"} / ₹{proposal.budgetINR?.toLocaleString() ?? "N/A"} •{" "}
              {new Date(proposal.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="scope" className="w-full">
        <TabsList className="w-full bg-secondary">
          <TabsTrigger value="scope" className="flex-1 gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <FileText className="h-3.5 w-3.5" /> Scope
          </TabsTrigger>
          <TabsTrigger value="outofscope" className="flex-1 gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Ban className="h-3.5 w-3.5" /> Out of Scope
          </TabsTrigger>
          <TabsTrigger value="pricing" className="flex-1 gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <DollarSign className="h-3.5 w-3.5" /> Pricing
          </TabsTrigger>
          <TabsTrigger value="contract" className="flex-1 gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Scale className="h-3.5 w-3.5" /> Contract
          </TabsTrigger>
        </TabsList>

        {[
          { key: "scope", content: proposal.generatedScope },
          { key: "outofscope", content: proposal.generatedOutOfScope || "No out-of-scope items defined." },
          { key: "pricing", content: proposal.generatedPricing },
          { key: "contract", content: proposal.generatedClauses },
        ].map(({ key, content }) => (
          <TabsContent key={key} value={key}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-xl p-6 card-shadow"
            >
              <pre className="whitespace-pre-wrap text-sm font-body text-foreground leading-relaxed">{content}</pre>
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </motion.div>
  );
}
