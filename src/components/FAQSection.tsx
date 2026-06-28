import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_FAQS } from "@/lib/types";
import { getAuth } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [queryEmail, setQueryEmail] = useState("");
  const [showQueryForm, setShowQueryForm] = useState(false);
  const { toast } = useToast();
  const auth = getAuth();

  const handlePostQuery = () => {
    if (!query.trim()) return;
    const email = queryEmail || auth?.email || "";
    toast({
      title: "Query Submitted!",
      description: `Your query has been sent to ${email}. We'll get back to you soon.`,
    });
    setQuery("");
    setQueryEmail("");
    setShowQueryForm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-primary/10">
          <HelpCircle className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">FAQ</h2>
          <p className="text-sm text-muted-foreground">Frequently asked questions</p>
        </div>
      </div>

      <div className="space-y-3">
        {DEFAULT_FAQS.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-4 flex items-center justify-between text-left"
            >
              <span className="text-sm font-medium text-foreground pr-4">{faq.question}</span>
              <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Post a query */}
      <div className="glass-card rounded-xl p-5">
        {!showQueryForm ? (
          <motion.div whileHover={{ scale: 1.01 }}>
            <Button
              onClick={() => setShowQueryForm(true)}
              variant="outline"
              className="w-full gap-2 border-primary/30 text-primary hover:bg-primary/10"
            >
              <MessageSquare className="h-4 w-4" /> Have a question? Post your query
            </Button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Post Your Query</h4>
            <Input
              type="email"
              placeholder="Your email (for response)"
              value={queryEmail || auth?.email || ""}
              onChange={e => setQueryEmail(e.target.value)}
              className="bg-secondary border-border"
            />
            <Textarea
              placeholder="Type your question here..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              rows={3}
              className="bg-secondary border-border"
            />
            <div className="flex gap-2">
              <Button onClick={handlePostQuery} disabled={!query.trim()} className="bg-primary text-primary-foreground gap-2">
                <Send className="h-3.5 w-3.5" /> Send Query
              </Button>
              <Button variant="outline" onClick={() => setShowQueryForm(false)} className="border-border">Cancel</Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
