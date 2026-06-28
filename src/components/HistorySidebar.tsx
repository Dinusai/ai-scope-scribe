import { motion, AnimatePresence } from "framer-motion";
import { History, Trash2, FileText, X, ChevronRight } from "lucide-react";
import type { Proposal } from "@/lib/types";
import { deleteProposal } from "@/lib/storage";

interface HistorySidebarProps {
  proposals: Proposal[];
  isOpen: boolean;
  onClose: () => void;
  onSelect: (p: Proposal) => void;
  onDelete: (id: string) => void;
}

export function HistorySidebar({ proposals, isOpen, onClose, onSelect, onDelete }: HistorySidebarProps) {
  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteProposal(id);
    onDelete(id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="fixed left-0 top-0 h-full w-80 bg-card border-r border-border z-50 flex flex-col"
          >
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-primary" />
                <h3 className="font-display font-semibold text-foreground">Proposal History</h3>
              </div>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {proposals.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No proposals yet</p>
              ) : (
                <AnimatePresence>
                  {proposals.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => { onSelect(p); onClose(); }}
                      className="group p-3 rounded-xl bg-secondary hover:bg-muted cursor-pointer transition-colors relative"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-lg bg-primary/10 mt-0.5">
                          <FileText className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{p.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {p.projectSize} • ${(p.budgetUSD ?? (p as any).budget ?? 0).toLocaleString()} / ₹{(p.budgetINR ?? 0).toLocaleString()} • {new Date(p.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={e => handleDelete(e, p.id)}
                            className="p-1.5 rounded-lg hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
