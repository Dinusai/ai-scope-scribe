import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, LogOut, FileText, HelpCircle, Plus, Sparkles } from "lucide-react";
import { LandingPage } from "@/components/LandingPage";
import { AuthPage } from "@/components/AuthPage";
import { ProposalForm } from "@/components/ProposalForm";
import { ProposalPreview } from "@/components/ProposalPreview";
import { HistorySidebar } from "@/components/HistorySidebar";
import { FAQSection } from "@/components/FAQSection";
import { getAuth, clearAuth, getProposals } from "@/lib/storage";
import type { Proposal } from "@/lib/types";

type View = "form" | "preview" | "faq";
type AppState = "landing" | "auth-login" | "auth-signup" | "app";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("landing");
  const [view, setView] = useState<View>("form");
  const [currentProposal, setCurrentProposal] = useState<Proposal | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    if (auth?.isLoggedIn) {
      setAppState("app");
      setProposals(getProposals());
    }
  }, []);

  const refreshProposals = useCallback(() => setProposals(getProposals()), []);

  const handleGenerated = (proposal: Proposal) => {
    setCurrentProposal(proposal);
    setView("preview");
    refreshProposals();
  };

  const handleLogout = () => {
    clearAuth();
    setAppState("landing");
  };

  const handleDeleteProposal = (id: string) => {
    if (currentProposal?.id === id) {
      setCurrentProposal(null);
      setView("form");
    }
    refreshProposals();
  };

  if (appState === "landing") {
    return <LandingPage onGetStarted={() => setAppState("auth-signup")} onSignIn={() => setAppState("auth-login")} />;
  }

  if (appState === "auth-login" || appState === "auth-signup") {
    return <AuthPage initialMode={appState === "auth-signup" ? "signup" : "login"} onLogin={() => { setAppState("app"); refreshProposals(); }} onBack={() => setAppState("landing")} />;
  }

  const auth = getAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl"
      >
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <Menu className="h-5 w-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                <Sparkles className="h-5 w-5 text-primary" />
              </motion.div>
              <h1 className="text-lg font-display font-bold text-gradient hidden sm:block">ProposalAI</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {[
              { v: "form" as View, icon: Plus, label: "New" },
              { v: "faq" as View, icon: HelpCircle, label: "FAQ" },
            ].map(({ v, icon: Icon, label }) => (
              <motion.button
                key={v}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setView(v)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </motion.button>
            ))}
            <div className="w-px h-6 bg-border mx-1" />
            <span className="text-xs text-muted-foreground hidden sm:block">{auth?.name}</span>
            <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Sidebar */}
      <HistorySidebar
        proposals={proposals}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelect={p => { setCurrentProposal(p); setView("preview"); }}
        onDelete={handleDeleteProposal}
      />

      {/* Main content */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <AnimatePresence mode="wait">
          {view === "form" && (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProposalForm onGenerated={handleGenerated} />
            </motion.div>
          )}
          {view === "preview" && currentProposal && (
            <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProposalPreview proposal={currentProposal} onBack={() => setView("form")} />
            </motion.div>
          )}
          {view === "faq" && (
            <motion.div key="faq" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <FAQSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating history indicator */}
      {proposals.length > 0 && !sidebarOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setSidebarOpen(true)}
          className="fixed bottom-6 left-6 p-3 rounded-full bg-primary text-primary-foreground card-shadow glow-shadow z-20"
        >
          <FileText className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-bold">
            {proposals.length}
          </span>
        </motion.button>
      )}
    </div>
  );
};

export default Index;
