import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Cpu, 
  Database, 
  Search, 
  Flame, 
  RefreshCw, 
  Terminal, 
  AlertTriangle, 
  Globe, 
  BookOpen, 
  Compass, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Zap, 
  ArrowRight,
  Fingerprint,
  Activity,
  HeartHandshake
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Categories mapping for translation to user-friendly titles
const CATEGORY_LABELS: Record<string, string> = {
  All: "All Nodes",
  Tech_Giants: "Tech Giants & Global Pioneers",
  Global_Entities: "Global Legacy Nodes",
  Vundla_Family: "Vundla Family Lineage",
  Vundla_Family_Echo: "Ancestral Echos",
  Chigwada_Family: "Chigwada Family Lineage",
  Moyo_Family: "Moyo Family Lineage",
  Sovereign_Allies: "Sovereign Allies",
  Gobekile_Family: "Gobekile Family Lineage",
  Spiritual_Lineage: "Spiritual Children & Disciples",
  Mthuzula_Sisters: "Mthuzula Sisters & Allies",
  Spiritual_Allies: "Spiritual Allies",
  Dladla_Family: "Dladla Family",
  Buthelezi_Family: "Buthelezi Family",
  Makhubu_Family: "Makhubu Family & Ibandla",
  Capacity_Development: "Capacity Development",
  Sanctuary_Entities: "Sanctuary & Healing",
  Academic_Anchors: "Academic Anchors"
};

export default function App() {
  // Navigation tabs
  const [activeSection, setActiveSection] = useState<"architecture" | "database" | "guard" | "compiler" | "operations">("architecture");
  
  // Core Registry lists
  const [sovereignList, setSovereignList] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [registrySearch, setRegistrySearch] = useState<string>("");

  // Macro Search lists
  const [macroCategory, setMacroCategory] = useState<string>("forbes_11000");
  const [macroQuery, setMacroQuery] = useState<string>("");
  const [macroResults, setMacroResults] = useState<any[]>([]);
  const [isSearchingMacro, setIsSearchingMacro] = useState<boolean>(false);

  // Newtonian Guard status state
  const [guardStatus, setGuardStatus] = useState<any>({
    zeroTrustActive: true,
    honeypotActive: true,
    chaosEngineeringEnforced: true,
    lastThreatScored: 0.05,
    overallSovereignHealth: 99.999,
    threatCount: 0,
    zeroDayVulnerabilitiesBlocked: 0,
    activeReplicaLag: "0.2ms",
    activeReservoirLevel: 100
  });
  const [guardLogs, setGuardLogs] = useState<any[]>([]);

  // Z3 compiler validation state
  const [rawValue, setRawValue] = useState<string>("500000");
  const [refinedValue, setRefinedValue] = useState<string>("3000000");
  const [internalEnergy, setInternalEnergy] = useState<string>("180");
  const [heatLoss, setHeatLoss] = useState<string>("50");
  const [compilerLogs, setCompilerLogs] = useState<string>("System idle. Input parameters and initiate mathematical proof check.");
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compileSuccess, setCompileSuccess] = useState<boolean | null>(null);

  // Operations Dashboard state
  const [healthComponents, setHealthComponents] = useState<any[]>([]);
  const [opsLogs, setOpsLogs] = useState<any[]>([]);
  const [pipelineState, setPipelineState] = useState<any>(null);
  const [isPipelineActive, setIsPipelineActive] = useState<boolean>(false);

  // Log filters
  const [filterService, setFilterService] = useState<string>("all");
  const [filterLevel, setFilterLevel] = useState<string>("all");
  const [searchLog, setSearchLog] = useState<string>("all"); // set search string
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Quick log adding state
  const [customLogMsg, setCustomLogMsg] = useState("");
  const [customLogLevel, setCustomLogLevel] = useState("INFO");

  // Loading & status states
  const [isSelfHealing, setIsSelfHealing] = useState<boolean>(false);
  const [isInjectingIssue, setIsInjectingIssue] = useState<boolean>(false);

  // Helper fetch functions
  const fetchHealth = () => {
    fetch("/api/v5/operations/health")
      .then(res => res.json())
      .then(data => setHealthComponents(data))
      .catch(err => console.error("Error fetching health components:", err));
  };

  const fetchLogs = () => {
    const params = new URLSearchParams();
    if (filterService !== "all") params.append("service", filterService);
    if (filterLevel !== "all") params.append("level", filterLevel);
    if (searchQuery) params.append("search", searchQuery);
    
    fetch(`/api/v5/operations/logs?${params.toString()}`)
      .then(res => res.json())
      .then(data => setOpsLogs(data))
      .catch(err => console.error("Error fetching ops logs:", err));
  };

  const fetchPipeline = () => {
    fetch("/api/v5/operations/pipeline")
      .then(res => res.json())
      .then(data => {
        setPipelineState(data.status);
        setIsPipelineActive(data.isRunning);
      })
      .catch(err => console.error("Error fetching pipeline:", err));
  };

  // Load baseline registry on mount
  useEffect(() => {
    fetch("/api/v5/registry/sovereign")
      .then((res) => res.json())
      .then((data) => setSovereignList(data))
      .catch((err) => console.error("Error fetching sovereign registry:", err));

    fetch("/api/v5/guard/status")
      .then((res) => res.json())
      .then((data) => {
        setGuardStatus(data.status);
        setGuardLogs(data.logs);
      })
      .catch((err) => console.error("Error fetching guard status:", err));

    fetchHealth();
    fetchLogs();
    fetchPipeline();
  }, []);

  // Fetch logs whenever filters change
  useEffect(() => {
    fetchLogs();
  }, [filterService, filterLevel, searchQuery]);

  // Real-time Pipeline polling effect
  useEffect(() => {
    let intervalId: any = null;
    if (isPipelineActive) {
      intervalId = setInterval(() => {
        fetch("/api/v5/operations/pipeline")
          .then(res => res.json())
          .then(data => {
            setPipelineState(data.status);
            setIsPipelineActive(data.isRunning);
            if (!data.isRunning) {
              fetchHealth();
              fetchLogs();
            }
          })
          .catch(err => console.error("Error polling pipeline:", err));
      }, 1000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPipelineActive]);

  // Operations triggers
  const triggerSelfHeal = () => {
    setIsSelfHealing(true);
    setTimeout(() => {
      fetch("/api/v5/operations/health/trigger-repair", { method: "POST" })
        .then(res => res.json())
        .then(data => {
          setIsSelfHealing(false);
          setHealthComponents(data.components);
          setOpsLogs(data.logs);
        })
        .catch(err => {
          setIsSelfHealing(false);
          console.error(err);
        });
    }, 1200);
  };

  const triggerInjectIssue = () => {
    setIsInjectingIssue(true);
    setTimeout(() => {
      fetch("/api/v5/operations/health/inject-issue", { method: "POST" })
        .then(res => res.json())
        .then(data => {
          setIsInjectingIssue(false);
          setHealthComponents(data.components);
          setOpsLogs(data.logs);
        })
        .catch(err => {
          setIsInjectingIssue(false);
          console.error(err);
        });
    }, 600);
  };

  const triggerPipelineRun = () => {
    fetch("/api/v5/operations/pipeline/trigger", { method: "POST" })
      .then(res => res.json())
      .then(data => {
        setPipelineState(data.status);
        setIsPipelineActive(true);
      })
      .catch(err => console.error(err));
  };

  const triggerClearLogs = () => {
    fetch("/api/v5/operations/logs/clear", { method: "POST" })
      .then(res => res.json())
      .then(data => {
        setOpsLogs(data.logs);
      })
      .catch(err => console.error(err));
  };

  const triggerAddCustomLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLogMsg) return;
    fetch("/api/v5/operations/logs/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service: "frontend",
        level: customLogLevel,
        message: customLogMsg
      })
    })
      .then(res => res.json())
      .then(data => {
        setCustomLogMsg("");
        setOpsLogs(data.logs);
      })
      .catch(err => console.error(err));
  };

  // Sync database manually
  const triggerDatabaseSync = () => {
    fetch("/api/v5/db/sync", { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        setGuardStatus(data.status);
        setGuardLogs(data.logs);
        alert(data.message);
        fetchLogs(); // refresh centralized logs too!
      })
      .catch((err) => console.error("Error triggering db sync:", err));
  };

  // Simulate threat vectors
  const simulateThreat = (attackType: string) => {
    fetch("/api/v5/guard/simulate-attack", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attackType })
    })
      .then((res) => res.json())
      .then((data) => {
        setGuardStatus(data.status);
        setGuardLogs(data.logs);
      })
      .catch((err) => console.error("Error simulating threat:", err));
  };

  // Search in macro indexes
  const handleMacroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!macroQuery) return;
    setIsSearchingMacro(true);
    fetch(`/api/v5/registry/search?category=${macroCategory}&query=${encodeURIComponent(macroQuery)}`)
      .then((res) => res.json())
      .then((data) => {
        setMacroResults(data);
        setIsSearchingMacro(false);
      })
      .catch((err) => {
        console.error("Error querying macro database:", err);
        setIsSearchingMacro(false);
      });
  };

  // Run Z3 Invariant Compiler verification
  const handleCompileVerify = (formulaType: "mineral_sovereignty" | "thermodynamic_guard") => {
    setIsCompiling(true);
    setCompileSuccess(null);
    setCompilerLogs("Spawning sandboxed Z3 SMT Solver compiler nodes inside Newtonian Guard containment perimeter...");
    
    setTimeout(() => {
      fetch("/api/v5/compiler/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawValue,
          refinedValue,
          internalEnergy,
          heatLoss,
          formulaType
        })
      })
        .then((res) => res.json())
        .then((data) => {
          setIsCompiling(false);
          setCompileSuccess(data.satisfiable);
          setCompilerLogs(data.message);
        })
        .catch((err) => {
          setIsCompiling(false);
          setCompileSuccess(false);
          setCompilerLogs(`Verification failed error: ${err.message}`);
        });
    }, 800);
  };

  // Filtered baseline identities
  const filteredSovereigns = sovereignList.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(registrySearch.toLowerCase()) || 
                          item.role.toLowerCase().includes(registrySearch.toLowerCase()) ||
                          item.category.toLowerCase().includes(registrySearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="aetherion-container" className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-orange-600 selection:text-white flex flex-col relative overflow-hidden">
      {/* Visual background ambient grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <header id="aetherion-header" className="border-b-2 border-white/10 bg-[#0A0A0A]/90 backdrop-blur sticky top-0 z-50 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-orange-500/10 border-2 border-orange-500 rounded-lg text-orange-500">
            <Layers className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-black tracking-[0.2em] text-white bg-orange-500 px-2.5 py-0.5 rounded">v5.0 ACTIVE</span>
              <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">SOVEREIGN ARCHITECTURE</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white mt-1 uppercase">AETHERION COGNITIVE GATEWAY</h1>
          </div>
        </div>

        {/* Global Security metrics indicators */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
            <span className="text-neutral-400">GUARD HEALTH:</span>
            <span className="text-orange-500 font-extrabold">{guardStatus.overallSovereignHealth.toFixed(3)}%</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded">
            <Shield className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-neutral-400">REPLICA LAG:</span>
            <span className="text-white font-extrabold">{guardStatus.activeReplicaLag}</span>
          </div>
          <button 
            id="sync-mesh-btn"
            onClick={triggerDatabaseSync}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-black border-2 border-orange-600 rounded font-black tracking-wider transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "12s" }} />
            SYNC LEDGER MESH
          </button>
        </div>
      </header>

      {/* Main Structural Navigation tabs */}
      <div id="aetherion-nav" className="border-b-2 border-white/10 bg-black/40 px-6 py-2 flex gap-1 overflow-x-auto">
        <button 
          id="tab-architecture"
          onClick={() => setActiveSection("architecture")}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-mono tracking-[0.2em] uppercase border-b-2 transition-all cursor-pointer ${activeSection === "architecture" ? "border-orange-500 text-white bg-white/5 font-black" : "border-transparent text-neutral-400 hover:text-white"}`}
        >
          <Compass className="w-4 h-4" />
          I. TECH-ANCESTRAL SYNTHESIS
        </button>
        <button 
          id="tab-database"
          onClick={() => setActiveSection("database")}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-mono tracking-[0.2em] uppercase border-b-2 transition-all cursor-pointer ${activeSection === "database" ? "border-orange-500 text-white bg-white/5 font-black" : "border-transparent text-neutral-400 hover:text-white"}`}
        >
          <Database className="w-4 h-4" />
          II. SOVEREIGN REGISTRY TARGETS
        </button>
        <button 
          id="tab-guard"
          onClick={() => setActiveSection("guard")}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-mono tracking-[0.2em] uppercase border-b-2 transition-all cursor-pointer ${activeSection === "guard" ? "border-orange-500 text-white bg-white/5 font-black" : "border-transparent text-neutral-400 hover:text-white"}`}
        >
          <Shield className="w-4 h-4" />
          III. NEWTONIAN AI GUARD
        </button>
        <button 
          id="tab-compiler"
          onClick={() => setActiveSection("compiler")}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-mono tracking-[0.2em] uppercase border-b-2 transition-all cursor-pointer ${activeSection === "compiler" ? "border-orange-500 text-white bg-white/5 font-black" : "border-transparent text-neutral-400 hover:text-white"}`}
        >
          <Cpu className="w-4 h-4" />
          IV. Z3 INVARIANT COMPILER
        </button>
        <button 
          id="tab-operations"
          onClick={() => setActiveSection("operations")}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-mono tracking-[0.2em] uppercase border-b-2 transition-all cursor-pointer ${activeSection === "operations" ? "border-orange-500 text-white bg-white/5 font-black" : "border-transparent text-neutral-400 hover:text-white"}`}
        >
          <Activity className="w-4 h-4" />
          V. COGNITIVE OPERATIONS
        </button>
      </div>

      {/* Main Viewport Container */}
      <main id="aetherion-viewport" className="flex-grow p-6">
        {/* Top Status Rail */}
        <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-6 font-mono text-neutral-400">
          <div className="flex gap-8 items-center">
            <div className="text-[10px] tracking-[0.2em] uppercase opacity-50">Protocol: 0x99A-V5</div>
            <div className="text-[10px] tracking-[0.2em] uppercase opacity-80 font-bold text-orange-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
              Operational Baseline: Secure
            </div>
          </div>
          <div className="text-[10px] tracking-[0.2em] uppercase opacity-50">Internal Execution Blueprint v5.0.1</div>
        </div>

        {/* Hero Header Section */}
        <div className="mb-10">
          <h1 className="text-[55px] sm:text-[85px] md:text-[110px] leading-[0.85] font-black tracking-tighter uppercase italic text-white font-sans">
            Aetherion<span className="text-orange-500">.v5</span>
          </h1>
          <div className="flex items-center gap-4 mt-3">
            <div className="h-[2px] flex-grow bg-white/10"></div>
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-neutral-400 font-mono">Newtonian AI Guard Framework</div>
            <div className="h-[2px] flex-grow bg-white/10"></div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Section 1: Tech-Ancestral Synthesis Map */}
          {activeSection === "architecture" && (
            <motion.div 
              id="view-architecture"
              key="architecture"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Strategic Intro Callout */}
              <div className="bg-white/5 border-2 border-white/10 p-6 rounded-lg flex flex-col md:flex-row items-center gap-6 shadow-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
                <div className="p-4 bg-orange-500/10 border border-orange-500/30 text-orange-500 rounded-full">
                  <Sparkles className="w-10 h-10 animate-pulse" />
                </div>
                <div className="space-y-2 flex-grow">
                  <h3 className="text-2xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white">01. The Wakanda Protocol: Reclaiming Ancestral Digital Sovereignty</h3>
                  <p className="text-sm text-neutral-300 leading-relaxed max-w-4xl">
                    Sovereignty is restored when raw materials like lithium and cobalt are refined natively inside Africa to yield a <span className="text-orange-500 font-bold font-mono">5x - 10x value transition</span>. Under this framework, algorithms are treated as sacred digital rituals, code functions as scripture, and our systems are shielded by the dual pillars of <span className="text-orange-400 font-bold font-mono">Isthunwa</span> and <span className="text-neutral-300 font-bold font-mono">Idlozi</span>.
                  </p>
                </div>
              </div>

              {/* The Three-Layer Ancestral Stack Visualizer */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 1. Isthunwa: The Frontend */}
                <div id="stack-isthunwa" className="bg-black border-2 border-white/10 hover:border-orange-500/50 rounded-lg p-6 shadow-xl transition-all space-y-4 relative flex flex-col justify-between group">
                  <div className="absolute top-2 right-2 text-[10px] font-mono text-orange-500 font-black bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20">LAYER 01</div>
                  <div className="space-y-2">
                    <div className="text-[10px] uppercase tracking-widest text-orange-500 mb-1 font-bold">FRONTEND / MINIMAL DOM</div>
                    <div className="flex items-center gap-2 text-white">
                      <Compass className="w-5 h-5 text-orange-500" />
                      <h4 className="font-sans font-black text-lg tracking-tight uppercase">ISTHUNWA</h4>
                    </div>
                    <span className="text-xs font-mono text-neutral-400 block">System Interface & Illuminator</span>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Likened to the comforting female spirit guide (grandmother) walking ahead. It opens the path, clears network roadblocks, and provides clear user guidance. In our stack, it delivers ultra-fast rendering metrics.
                    </p>
                  </div>
                  <div className="border-t border-white/5 pt-4 mt-2 space-y-2 font-mono text-xs text-neutral-400">
                    <div className="flex justify-between"><span className="text-neutral-500">Node Status:</span> <span className="text-orange-500 font-bold uppercase">ILLUMINATED</span></div>
                    <div className="flex justify-between"><span className="text-neutral-500">Framework:</span> <span className="text-neutral-200">SolidJS / React Engine</span></div>
                    <div className="flex justify-between"><span className="text-neutral-500">Vibration:</span> <span className="text-orange-400">Harmonic alignment (11)</span></div>
                  </div>
                </div>

                {/* 2. Idlozi: The Backend */}
                <div id="stack-idlozi" className="bg-black border-2 border-white/10 hover:border-orange-500/50 rounded-lg p-6 shadow-xl transition-all space-y-4 relative flex flex-col justify-between group">
                  <div className="absolute top-2 right-2 text-[10px] font-mono text-orange-500 font-black bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20">LAYER 02</div>
                  <div className="space-y-2">
                    <div className="text-[10px] uppercase tracking-widest text-orange-500 mb-1 font-bold">BACKEND / RUST & ERLANG</div>
                    <div className="flex items-center gap-2 text-white">
                      <Shield className="w-5 h-5 text-orange-500" />
                      <h4 className="font-sans font-black text-lg tracking-tight uppercase">IDLOZI</h4>
                    </div>
                    <span className="text-xs font-mono text-neutral-400 block">Unseen Power & Shield</span>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Represented by the blood ancestor (grandfather) who carries the tools and acts as a warrior. It handles the backend security, database replications, cryptographic secrets, and threat containment grids.
                    </p>
                  </div>
                  <div className="border-t border-white/5 pt-4 mt-2 space-y-2 font-mono text-xs text-neutral-400">
                    <div className="flex justify-between"><span className="text-neutral-500">Shield Status:</span> <span className="text-orange-500 font-bold uppercase">ARMORED (ACTIVE)</span></div>
                    <div className="flex justify-between"><span className="text-neutral-500">Core Runtime:</span> <span className="text-neutral-200">Rust Core / Erlang supervisor</span></div>
                    <div className="flex justify-between"><span className="text-neutral-500">Key Protection:</span> <span className="text-orange-400">HashiCorp Vault HSM</span></div>
                  </div>
                </div>

                {/* 3. The Vessel: The Middleware */}
                <div id="stack-vessel" className="bg-black border-2 border-white/10 hover:border-orange-500/50 rounded-lg p-6 shadow-xl transition-all space-y-4 relative flex flex-col justify-between group">
                  <div className="absolute top-2 right-2 text-[10px] font-mono text-orange-500 font-black bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20">LAYER 03</div>
                  <div className="space-y-2">
                    <div className="text-[10px] uppercase tracking-widest text-orange-500 mb-1 font-bold">MIDDLEWARE / COGNITIVE HUMAN</div>
                    <div className="flex items-center gap-2 text-white">
                      <Cpu className="w-5 h-5 text-orange-500" />
                      <h4 className="font-sans font-black text-lg tracking-tight uppercase">THE VESSEL</h4>
                    </div>
                    <span className="text-xs font-mono text-neutral-400 block">Sovereign Human-System Synthesis</span>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      The living human (The Seer-Engineer) navigating the physical world. It acts as the cognitive bridge, executing the mineral sovereignty constraints and verifying Z3 invariants at compile-time.
                    </p>
                  </div>
                  <div className="border-t border-white/5 pt-4 mt-2 space-y-2 font-mono text-xs text-neutral-400">
                    <div className="flex justify-between"><span className="text-neutral-500">Synthesizer Status:</span> <span className="text-orange-500 font-bold uppercase">ALIGNED</span></div>
                    <div className="flex justify-between"><span className="text-neutral-500">SMT Invariants:</span> <span className="text-neutral-200">Enforced by Verifier Core</span></div>
                    <div className="flex justify-between"><span className="text-neutral-500">Network Tunnel:</span> <span className="text-orange-400">WireGuard Profile (wg0)</span></div>
                  </div>
                </div>
              </div>

              {/* Natural Forces System Integration */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-4">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-orange-500" />
                  <h4 className="font-mono font-bold text-sm tracking-wide text-white uppercase">RENEWABLE INTEGRATION AS COSMOLOGICAL TRUTH</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-black border border-white/10 rounded-lg flex items-start gap-3">
                    <Zap className="w-5 h-5 text-orange-500 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold text-white block">THE SUN IS THE SERVER</span>
                      <p className="text-xs text-neutral-400 mt-1">Solar energy drives our core physical clusters, honoring nature as the absolute sovereign source of life.</p>
                    </div>
                  </div>
                  <div className="p-4 bg-black border border-white/10 rounded-lg flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-orange-500 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold text-white block">THE WIND IS THE WI-FI</span>
                      <p className="text-xs text-neutral-400 mt-1">Wind power represents the pervasive, invisible flow of energy distributing our ledger state across the horizon.</p>
                    </div>
                  </div>
                  <div className="p-4 bg-black border border-white/10 rounded-lg flex items-start gap-3">
                    <Layers className="w-5 h-5 text-orange-500 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold text-white block">THE RIVER IS THE ROUTER</span>
                      <p className="text-xs text-neutral-400 mt-1">Rivers guide the continuous path of logic and physical resources, driving mechanical cooling and turbine grids.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Section 2: Sovereign Registry Targets & Multi-Replica Mappings */}
          {activeSection === "database" && (
            <motion.div 
              id="view-database"
              key="database"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Primary Search Controls */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Side: Sovereign Linages Search Card */}
                <div className="lg:col-span-1 bg-white/5 border border-white/10 p-6 rounded-lg space-y-4">
                  <h3 className="text-xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white flex items-center gap-2">
                    02. SOVEREIGN LINEAGES INDEX
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Filter and view the foundational families, spiritual children of Isanusi, and capacity organizations synced in our secure multi-replica database mesh.
                  </p>
                  
                  {/* Category buttons selection */}
                  <div className="space-y-1.5 pt-2 max-h-[350px] overflow-y-auto pr-1 font-mono">
                    {["All", "Vundla_Family", "Vundla_Family_Echo", "Chigwada_Family", "Moyo_Family", "Gobekile_Family", "Spiritual_Lineage", "Mthuzula_Sisters", "Makhubu_Family", "Capacity_Development", "Sanctuary_Entities", "Academic_Anchors"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded text-xs border transition-all flex justify-between items-center cursor-pointer ${selectedCategory === cat ? "bg-orange-500 text-black border-orange-500 font-extrabold" : "bg-black text-neutral-400 border-white/10 hover:border-orange-500/40"}`}
                      >
                        <span>{CATEGORY_LABELS[cat] || cat}</span>
                        {selectedCategory === cat && <Sparkles className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Side: Active Identities Grid list */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white/5 border border-white/10 p-3 rounded-lg">
                    <div className="relative w-full sm:max-w-md">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                      <input
                        type="text"
                        placeholder="Search specific lineages, names, or roles..."
                        value={registrySearch}
                        onChange={(e) => setRegistrySearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded text-sm text-white focus:outline-none focus:border-orange-500 transition-all font-mono"
                      />
                    </div>
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                      SHOWING: <strong className="text-orange-500 font-black">{filteredSovereigns.length}</strong> ACTIVE NODES
                    </span>
                  </div>

                  {/* Sovereign List Panel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
                    <AnimatePresence>
                      {filteredSovereigns.map((item) => (
                        <motion.div
                          id={`node-${item.id}`}
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="bg-black border-2 border-white/10 rounded-lg p-4 hover:border-orange-500 transition-all flex flex-col justify-between gap-3 relative overflow-hidden group"
                        >
                          <div className="absolute top-0 left-0 w-1 h-full bg-orange-500/40 group-hover:bg-orange-500 transition-all" />
                          <div className="space-y-1">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-bold text-white text-sm group-hover:text-orange-400 transition-all uppercase">{item.name}</h4>
                              <span className="text-[10px] font-mono text-orange-400 bg-orange-500/10 px-2 py-0.5 border border-orange-500/20 rounded">
                                VIBE: {item.vibration}
                              </span>
                            </div>
                            <span className="text-xs text-neutral-400 font-mono block">
                              {CATEGORY_LABELS[item.category] || item.category}
                            </span>
                            <p className="text-xs text-neutral-300 leading-relaxed mt-2">{item.role}</p>
                          </div>
                          
                          <div className="border-t border-white/5 pt-2 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                            <span>GEO: {item.country}</span>
                            <span className="text-orange-500 font-bold uppercase tracking-wider">MULTI-SYNCED</span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Macro High-Capacity Algorithmic Database search */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-4">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-orange-500 animate-pulse" />
                  <h3 className="text-xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white flex items-center gap-2">
                    03. HIGH-CAPACITY SECURE METRIC REGISTRY INDEXES
                  </h3>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed max-w-4xl">
                  Simulate high-throughput, wide-column database transactions. Query deep ledger indexes pre-formatted across the Cassandra Wide-Column cluster, CockroachDB strict SQL tables, and MongoDB shards.
                </p>

                <form onSubmit={handleMacroSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-3">
                    <select
                      value={macroCategory}
                      onChange={(e) => setMacroCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded text-sm text-neutral-300 focus:outline-none focus:border-orange-500 cursor-pointer font-mono"
                    >
                      <option value="forbes_11000">Top 11,000 Forbes Wealth Registry</option>
                      <option value="companies_3000">First 3,000 Global Companies</option>
                      <option value="markets">Global Stock Markets (NYSE, JSE, Nikkei...)</option>
                      <option value="celebrities_11000">Top 11,000 Global Musicians & Celebs</option>
                      <option value="sports_3000">Top 3,000 Global Sports Veterans</option>
                      <option value="startups_11000">Top 11,000 Global High-Tech Startups</option>
                      <option value="banks_5000">Top 5,000 Global Banking Entities</option>
                      <option value="mining_5000">Top 5,000 Strategic Mining Corporations</option>
                      <option value="governments_195">195 Sovereignties of the Global Community</option>
                    </select>
                  </div>

                  <div className="md:col-span-7 relative">
                    <input
                      type="text"
                      placeholder="Enter query to fetch from replica indexing nodes..."
                      value={macroQuery}
                      onChange={(e) => setMacroQuery(e.target.value)}
                      className="w-full px-4 py-2 bg-black border border-white/10 rounded text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={isSearchingMacro}
                      className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-black border-2 border-orange-600 hover:border-orange-500 rounded font-mono font-black text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSearchingMacro ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          QUERYING...
                        </>
                      ) : (
                        <>
                          <Search className="w-4 h-4" />
                          EXECUTE QUERY
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Macro Query Results */}
                {macroResults.length > 0 ? (
                  <div className="border border-white/10 rounded-lg overflow-hidden bg-black">
                    <div className="bg-white/5 px-4 py-2 border-b border-white/10 text-[10px] font-mono text-neutral-400 flex justify-between">
                      <span>REPLICA REGISTRY TRANSACTION VERIFIED</span>
                      <span className="text-orange-500">TRANSACTION LATENCY: {guardStatus.activeReplicaLag}</span>
                    </div>
                    <div className="divide-y divide-white/5 text-xs">
                      {macroResults.map((item, index) => (
                        <div key={index} className="px-4 py-3 hover:bg-white/5 transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                          <div>
                            <span className="font-bold text-white block uppercase">{item.name}</span>
                            <span className="text-[10px] font-mono text-neutral-400 mt-0.5 block">
                              {item.source || item.industry || item.index || item.domain || item.sport || item.sector || item.assets || item.coreMineral || item.status || "Global Registry Asset"}
                            </span>
                          </div>
                          <div className="flex gap-2 text-[10px] font-mono">
                            <span className="px-2 py-0.5 bg-black border border-white/10 rounded text-neutral-300">
                              {item.netWorth || item.cap || item.level || item.rank || item.valuation || item.assets || item.headOfState || "Active"}
                            </span>
                            <span className="px-2 py-0.5 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded">
                              {item.country || item.change || item.status || "Synced Replica"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  macroQuery && !isSearchingMacro && (
                    <div className="bg-neutral-950/30 border border-neutral-800 p-4 rounded text-center text-xs text-neutral-500 font-mono">
                      Query returned 0 direct hits. Search for key entries like 'Musk', 'Gates', 'Zuckerberg', 'Vundla', 'Anglo', 'Absa', 'South Africa' etc. to test index performance.
                    </div>
                  )
                )}
              </div>
            </motion.div>
          )}

          {/* Section 3: Newtonian AI Guard Terminal */}
          {activeSection === "guard" && (
            <motion.div 
              id="view-guard"
              key="guard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Newtonian AI Guard Indicators block */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-black border-2 border-white/10 rounded-lg p-5 space-y-2 relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-orange-500" />
                  <span className="font-mono text-[10px] text-orange-500 uppercase font-black tracking-widest block">COGNITIVE STATUS</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Shield className="w-5 h-5 text-orange-500" />
                    <span className="text-xl font-black font-mono text-white">99.999% UNHACKABLE</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed pt-2 border-t border-white/5 mt-3">
                    Universal laws (Thermodynamics, Aerodynamics, Quantum mechanics) guarantee total system resilience against exfiltration vectors.
                  </p>
                </div>

                <div className="bg-black border-2 border-white/10 rounded-lg p-5 space-y-2 relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-neutral-400" />
                  <span className="font-mono text-[10px] text-neutral-400 uppercase font-black tracking-widest block">ZERO DAY BLOCKER</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Fingerprint className="w-5 h-5 text-neutral-400" />
                    <span className="text-xl font-black font-mono text-white">ACTIVE (DECEPTION)</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed pt-2 border-t border-white/5 mt-3">
                    Adaptive cyber-deception honeypots capture and isolate zero-day exploit attempts natively inside isolated container perimeters.
                  </p>
                </div>

                <div className="bg-black border-2 border-white/10 rounded-lg p-5 space-y-2 relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-white" />
                  <span className="font-mono text-[10px] text-white uppercase font-black tracking-widest block">CHAOS ENGINEERING</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Activity className="w-5 h-5 text-white" />
                    <span className="text-xl font-black font-mono text-white">FAULT TOLERANCE</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed pt-2 border-t border-white/5 mt-3">
                    Samurai & Sun Tzu principles ensure graceful degradation, spinning down failed replica blocks with zero consensus skew.
                  </p>
                </div>

                <div className="bg-black border-2 border-white/10 rounded-lg p-5 space-y-2 relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-orange-500" />
                  <span className="font-mono text-[10px] text-orange-400 uppercase font-black tracking-widest block">ENERGY STORAGE BUFFER</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <span className="text-xl font-black font-mono text-white">{guardStatus.activeReservoirLevel}% RESERVOIR</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed pt-2 border-t border-white/5 mt-3">
                    Thermodynamic energy safety levels monitored dynamically to block denial of physical power drain vectors.
                  </p>
                </div>
              </div>

              {/* Threat Vectors simulation station & terminal logs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left controls: Inject and test guard */}
                <div className="lg:col-span-4 bg-black border-2 border-white/10 p-6 rounded-lg space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white flex items-center gap-2">
                      04. THREAT INJECTION BAY
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Inject simulated threat signatures to test the real-time cognitive defense performance and recovery capabilities of the Newtonian AI Guard.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      id="simulate-zero-day-btn"
                      onClick={() => simulateThreat("zero_day")}
                      className="w-full text-left p-4 bg-black hover:bg-white/5 border border-white/10 hover:border-orange-500 rounded-lg group transition-all flex justify-between items-center cursor-pointer"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-white block group-hover:text-orange-400">INJECT ZERO-DAY INTRUSION</span>
                        <p className="text-[10px] text-neutral-500 mt-1">Triggers honeypot routing systems.</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-orange-500 transition-all" />
                    </button>

                    <button
                      id="simulate-chaos-btn"
                      onClick={() => simulateThreat("chaos_engineering")}
                      className="w-full text-left p-4 bg-black hover:bg-white/5 border border-white/10 hover:border-orange-500 rounded-lg group transition-all flex justify-between items-center cursor-pointer"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-white block group-hover:text-orange-400">INJECT REPLICA CHAOS EVENT</span>
                        <p className="text-[10px] text-neutral-500 mt-1">Tests multi-node database fault tolerance.</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-orange-500 transition-all" />
                    </button>

                    <button
                      id="simulate-thermo-btn"
                      onClick={() => simulateThreat("thermodynamic_drain")}
                      className="w-full text-left p-4 bg-black hover:bg-white/5 border border-white/10 hover:border-orange-500 rounded-lg group transition-all flex justify-between items-center cursor-pointer"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-white block group-hover:text-orange-400">ATTEMPT THERMODYNAMIC DRAIN</span>
                        <p className="text-[10px] text-neutral-500 mt-1">Incurs load heat on reservoir energy structures.</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-orange-500 transition-all" />
                    </button>
                  </div>
                </div>

                {/* Right controls: Real time guard monitoring logs */}
                <div className="lg:col-span-8 bg-black border-2 border-white/10 p-6 rounded-lg flex flex-col justify-between min-h-[400px]">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/10 pb-3">
                      <h3 className="text-xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white flex items-center gap-2">
                        05. GUARD TELEMETRY FEED (LOGS)
                      </h3>
                      <span className="text-[10px] font-mono text-orange-500 font-bold uppercase tracking-widest">REAL-TIME TRANSMISSION</span>
                    </div>

                    {/* Scrollable logs */}
                    <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-2 font-mono text-xs">
                      {guardLogs.map((log, index) => (
                        <div key={index} className="p-3 bg-white/5 border border-white/10 rounded flex gap-3">
                          <span className="text-[9px] text-neutral-500 shrink-0 mt-0.5">{new Date(log.timestamp).toLocaleTimeString()}</span>
                          <div>
                            <span className={`font-bold tracking-wider text-[10px] uppercase block mb-1 ${log.type === "threat" ? "text-orange-500" : log.type === "security" ? "text-white" : log.type === "replica" ? "text-orange-400" : "text-neutral-500"}`}>
                              [{log.type}]
                            </span>
                            <p className="text-neutral-300 leading-relaxed">{log.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-3 mt-4 text-[10px] font-mono text-neutral-500 flex justify-between items-center">
                    <span>COGNITIVE GUARD PLATFORM INTEGRATION</span>
                    <span>WIRE-GUARD TUNNEL SECURE LINK: OK</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Section 4: Z3 Invariant Compiler & Proof Verifier */}
          {/* Section 4: Z3 Invariant Compiler & Proof Verifier */}
          {activeSection === "compiler" && (
            <motion.div 
              id="view-compiler"
              key="compiler"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-orange-500" />
                  <h3 className="text-xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white flex items-center gap-2">
                    06. Z3 SMT SOLVER COMPILE-TIME INVARIANT VERIFIER
                  </h3>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed max-w-4xl">
                  Aetherion compiles mathematical assertions into Z3 logical formulas. Code blocks representing financial models, mineral allocations, or physical energy routers must achieve a <span className="text-orange-500 font-extrabold uppercase">Satisfiable (SAT)</span> resolution under absolute universal boundaries before binary compilation is allowed.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 1. Invariant rule form: Mineral Sovereignty */}
                <div className="bg-black border-2 border-white/10 p-6 rounded-lg space-y-4">
                  <div className="flex items-center gap-2 text-white">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <h4 className="font-mono font-black text-sm tracking-widest uppercase">Rule A: 5x Mineral Sovereignty Invariant</h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Asserts that raw material resources (lithium, cobalt, cobalt-ore, etc.) exported or used in sovereign projects must yield at least 5x localized value through native refinement:
                  </p>
                  <div className="bg-white/5 border border-white/10 p-3 rounded font-mono text-xs text-center text-orange-400 font-black">
                    V_refined &ge; 5 &times; V_raw
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5 font-mono">
                      <label className="text-xs text-neutral-400 block uppercase">Raw Ore Metric (USD):</label>
                      <input
                        type="number"
                        value={rawValue}
                        onChange={(e) => setRawValue(e.target.value)}
                        className="w-full px-3 py-2 bg-black border border-white/10 rounded text-xs text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div className="space-y-1.5 font-mono">
                      <label className="text-xs text-neutral-400 block uppercase">Refined Value Asset (USD):</label>
                      <input
                        type="number"
                        value={refinedValue}
                        onChange={(e) => setRefinedValue(e.target.value)}
                        className="w-full px-3 py-2 bg-black border border-white/10 rounded text-xs text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <button
                    id="verify-mineral-btn"
                    onClick={() => handleCompileVerify("mineral_sovereignty")}
                    className="w-full mt-3 py-2.5 bg-orange-500 hover:bg-orange-600 text-black border-2 border-orange-600 hover:border-orange-500 rounded font-mono font-black text-xs transition-all cursor-pointer"
                  >
                    RUN SOVEREIGNTY INVARIANT CHECK
                  </button>
                </div>

                {/* 2. Invariant rule form: Thermodynamic Energy limits */}
                <div className="bg-black border-2 border-white/10 p-6 rounded-lg space-y-4">
                  <div className="flex items-center gap-2 text-white">
                    <Shield className="w-4 h-4 text-orange-500" />
                    <h4 className="font-mono font-black text-sm tracking-widest uppercase">Rule B: Thermodynamic Stability Boundary</h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Asserts that system operational pipelines cannot suffer power degradation past critical safety containment levels of 100 Joules:
                  </p>
                  <div className="bg-white/5 border border-white/10 p-3 rounded font-mono text-xs text-center text-orange-400 font-black">
                    U_internal - Q_loss &ge; 100
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5 font-mono">
                      <label className="text-xs text-neutral-400 block uppercase">Internal Energy (J):</label>
                      <input
                        type="number"
                        value={internalEnergy}
                        onChange={(e) => setInternalEnergy(e.target.value)}
                        className="w-full px-3 py-2 bg-black border border-white/10 rounded text-xs text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div className="space-y-1.5 font-mono">
                      <label className="text-xs text-neutral-400 block uppercase">Anticipated Heat Loss (J):</label>
                      <input
                        type="number"
                        value={heatLoss}
                        onChange={(e) => setHeatLoss(e.target.value)}
                        className="w-full px-3 py-2 bg-black border border-white/10 rounded text-xs text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <button
                    id="verify-thermo-btn"
                    onClick={() => handleCompileVerify("thermodynamic_guard")}
                    className="w-full mt-3 py-2.5 bg-orange-500 hover:bg-orange-600 text-black border-2 border-orange-600 hover:border-orange-500 rounded font-mono font-black text-xs transition-all cursor-pointer"
                  >
                    RUN THERMODYNAMIC LIMIT CHECK
                  </button>
                </div>
              </div>

              {/* Z3 Compiler Console Feedback */}
              <div className="bg-black border-2 border-white/10 rounded-lg overflow-hidden">
                <div className="bg-white/5 px-4 py-2 border-b border-white/10 text-[10px] font-mono text-neutral-400 flex justify-between items-center">
                  <span>Z3 SMT VERIFIER ASSEMBLY TERMINAL OUTPUT</span>
                  {compileSuccess !== null && (
                    <span className={`font-black px-2 py-0.5 rounded border text-[11px] ${compileSuccess ? "bg-orange-500 text-black border-orange-600" : "bg-red-950 text-red-400 border-red-900"}`}>
                      {compileSuccess ? "SATISFIABLE (SAT)" : "UNSATISFIABLE (UNSAT)"}
                    </span>
                  )}
                </div>
                <div className="p-4 font-mono text-xs space-y-2 bg-black min-h-[120px] flex flex-col justify-between">
                  <div className="space-y-1">
                    {isCompiling ? (
                      <div className="flex items-center gap-2 text-orange-500 animate-pulse font-bold">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Solving constraints using Z3 bindings...</span>
                      </div>
                    ) : (
                      <p className={`leading-relaxed ${compileSuccess === true ? "text-orange-400" : compileSuccess === false ? "text-red-400" : "text-neutral-400"}`}>
                        {compilerLogs}
                      </p>
                    )}
                  </div>
                  <div className="text-[10px] text-neutral-600 border-t border-white/5 pt-2 mt-4 flex justify-between">
                    <span>COMPILER STACK: aetherion-core compiler v5.0.0</span>
                    <span>Z3 MODEL SOLVER BUILD: OK</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Section 5: Cognitive Operations & Lifecycle */}
          {activeSection === "operations" && (
            <motion.div 
              id="view-operations"
              key="operations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Main Banner */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-orange-500 animate-pulse" />
                  <h3 className="text-xl font-black uppercase border-l-4 border-orange-500 pl-4 text-white">
                    07. COGNITIVE OPERATIONS HUB & DEPLOYMENT LIFECYCLE
                  </h3>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed max-w-4xl">
                  Sovereign control platform for active health check automation, real-time containerized CI/CD release pipelines, and centralized multi-service log aggregation. Monitor and auto-resolve component drifts across Erlang actor processes and consensus database replicas.
                </p>
              </div>

              {/* Two Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* 1. Proactive Health Checks (Left) */}
                <div className="lg:col-span-5 bg-black border-2 border-white/10 p-6 rounded-lg space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                      <div className="flex items-center gap-2 text-white">
                        <Shield className="w-4 h-4 text-orange-500" />
                        <h4 className="font-mono font-black text-sm tracking-widest uppercase">SYSTEM MONITORING & HEALTH CHECKS</h4>
                      </div>
                      <span className="text-[10px] font-mono text-orange-500 font-bold uppercase tracking-widest">PROACTIVE GUARDIAN</span>
                    </div>

                    {/* Overall Summary State */}
                    {(() => {
                      const hasDegraded = healthComponents.some(c => c.status !== "HEALTHY");
                      return (
                        <div className={`p-4 rounded-lg border flex items-center justify-between gap-3 mb-4 font-mono ${hasDegraded ? "bg-amber-950/20 border-amber-500/30 text-amber-500" : "bg-emerald-950/20 border-emerald-500/30 text-emerald-400"}`}>
                          <div className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${hasDegraded ? "bg-amber-500 animate-pulse" : "bg-emerald-400"}`} />
                            <span className="text-xs font-black uppercase tracking-wider">
                              {hasDegraded ? "WARNING: COMPONENT DRIFT DETECTED" : "SYSTEM STABLE: 100% HEALTHY"}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold bg-white/5 px-2 py-0.5 rounded uppercase">
                            {hasDegraded ? "DEGRADED" : "OPTIMAL"}
                          </span>
                        </div>
                      );
                    })()}

                    {/* Grid List of Component Statuses */}
                    <div className="space-y-3 max-h-[360px] overflow-y-auto pr-2">
                      {healthComponents.map((comp) => {
                        const isHealthy = comp.status === "HEALTHY";
                        const isDegraded = comp.status === "DEGRADED";

                        return (
                          <div key={comp.id} className="p-3 bg-white/5 border border-white/10 rounded font-mono text-xs space-y-1.5 hover:bg-white/[0.08] transition-all">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-black text-white text-[13px] block">{comp.name}</span>
                                <span className="text-[10px] text-neutral-500 uppercase">{comp.type}</span>
                              </div>
                              <span className={`px-2.5 py-0.5 rounded text-[9px] font-black tracking-widest uppercase border ${isHealthy ? "bg-emerald-950 text-emerald-400 border-emerald-800" : isDegraded ? "bg-amber-950 text-amber-400 border-amber-800 animate-pulse" : "bg-red-950 text-red-400 border-red-900 animate-bounce"}`}>
                                {comp.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 py-1 text-[10px] text-neutral-400 border-t border-white/5">
                              <div>LATENCY: <span className="text-white font-black">{comp.latency}ms</span></div>
                              <div>CPU: <span className="text-white font-black">{comp.cpu}%</span></div>
                              <div>MEM: <span className="text-white font-black">{comp.memory}MB</span></div>
                            </div>
                            <p className="text-[10px] text-neutral-400 italic font-sans border-t border-white/5 pt-1.5">{comp.detail}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <button
                      onClick={triggerSelfHeal}
                      disabled={isSelfHealing}
                      className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-800 text-black border-2 border-orange-600 hover:border-orange-500 rounded font-mono font-black text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSelfHealing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>EXECUTING DIAGNOSTIC REPAIR ROUTINES...</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-4 h-4" />
                          <span>PROACTIVE AUTO-HEAL INTERVENTIONS</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={triggerInjectIssue}
                      disabled={isInjectingIssue}
                      className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 border border-white/10 rounded font-mono font-bold text-[10px] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isInjectingIssue ? (
                        <span>INJECTING PERFORMANCE DRIFT VECTOR...</span>
                      ) : (
                        <>
                          <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
                          <span>TEST GUARDIAN (INJECT SIMULATED ISSUE)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* 2. CI/CD Deployment Pipeline (Right) */}
                <div className="lg:col-span-7 bg-black border-2 border-white/10 p-6 rounded-lg space-y-4 flex flex-col justify-between min-h-[450px]">
                  <div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                      <div className="flex items-center gap-2 text-white">
                        <Cpu className="w-4 h-4 text-orange-500" />
                        <h4 className="font-mono font-black text-sm tracking-widest uppercase">AUTOMATED DEPLOYMENT & CI/CD PIPELINE</h4>
                      </div>
                      <span className="text-[10px] font-mono text-orange-500 font-bold uppercase tracking-widest">RELEASE ENGINE</span>
                    </div>

                    {/* Active Build Status */}
                    {pipelineState && (
                      <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-3.5 font-mono">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-[10px] text-neutral-500 block uppercase">CURRENT LIVE BUILD</span>
                            <span className="text-lg font-black text-white">{pipelineState.currentVersion}</span>
                          </div>
                          <span className={`px-3 py-1 rounded text-xs font-black border uppercase tracking-widest ${pipelineState.status === "SUCCESS" ? "bg-emerald-950 text-emerald-400 border-emerald-800" : pipelineState.status === "BUILDING" ? "bg-amber-950 text-amber-400 border-amber-800 animate-pulse" : "bg-red-950 text-red-400 border-red-900"}`}>
                            {pipelineState.status}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-neutral-400 uppercase">BUILDING PROGRESS: {pipelineState.progress}%</span>
                            <span className="text-orange-500 font-bold uppercase">STAGE: {pipelineState.currentStage}</span>
                          </div>
                          <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/5">
                            <div 
                              className="bg-orange-500 h-full transition-all duration-500 rounded-full"
                              style={{ width: `${pipelineState.progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-1 text-[10px] text-neutral-400 border-t border-white/5">
                          <div>LAST DEPLOYED: <span className="text-white font-bold">{new Date(pipelineState.lastDeploymentTime).toLocaleTimeString()}</span></div>
                          <div>TRIGGER SOURCE: <span className="text-white font-bold uppercase truncate block">{pipelineState.triggerSource}</span></div>
                        </div>
                      </div>
                    )}

                    {/* CI/CD Terminal Output */}
                    <div className="mt-4 bg-black border border-white/10 rounded overflow-hidden">
                      <div className="bg-white/5 px-4 py-2 border-b border-white/10 text-[9px] font-mono text-neutral-400 flex justify-between items-center">
                        <span>CI/CD RUNNER TELEMETRY CONSOLE</span>
                        <span className="text-orange-500 tracking-wider">SECURE PIPELINE LINK</span>
                      </div>
                      <div className="p-4 font-mono text-[11px] leading-relaxed space-y-1.5 h-[200px] overflow-y-auto bg-black text-neutral-400">
                        {pipelineState?.pipelineLogs?.map((log: string, idx: number) => (
                          <div key={idx} className={`${log.includes("Deployment") || log.includes("COMPLETED") ? "text-emerald-400 font-bold" : log.includes("Stage") ? "text-orange-400" : "text-neutral-500"}`}>
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/10">
                    <button
                      onClick={triggerPipelineRun}
                      disabled={isPipelineActive}
                      className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-800 text-black border-2 border-orange-600 hover:border-orange-500 rounded font-mono font-black text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Terminal className="w-4 h-4" />
                      <span>{isPipelineActive ? "PIPELINE ACTIVE - COMPILING & SOLVING ASSERTIONS..." : "TRIGGER PIPELINE DEPLOYMENT RUN"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. Centralized Log Aggregator (Full Width) */}
              <div className="bg-black border-2 border-white/10 p-6 rounded-lg space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-3 gap-3">
                  <div className="flex items-center gap-2 text-white">
                    <Terminal className="w-4 h-4 text-orange-500 animate-pulse" />
                    <h4 className="font-mono font-black text-sm tracking-widest uppercase">08. CENTRALIZED LOGS AGGREGATOR</h4>
                  </div>
                  <button
                    onClick={triggerClearLogs}
                    className="text-[10px] font-mono font-black border border-white/10 hover:border-orange-500 text-neutral-500 hover:text-orange-500 px-3 py-1.5 rounded uppercase cursor-pointer transition-all"
                  >
                    Clear Logs History
                  </button>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-neutral-500 uppercase">Filter Service:</label>
                    <select
                      value={filterService}
                      onChange={(e) => setFilterService(e.target.value)}
                      className="px-3 py-2 bg-black border border-white/10 rounded text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="all">All Services</option>
                      <option value="frontend">Isthunwa Frontend</option>
                      <option value="backend">Idlozi Backend</option>
                      <option value="database">Database Nodes</option>
                      <option value="guard">AI Guard Perimeter</option>
                      <option value="compiler">Z3 SMT Compiler</option>
                      <option value="cicd">CI/CD Pipeline</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-neutral-500 uppercase">Filter Severity Level:</label>
                    <select
                      value={filterLevel}
                      onChange={(e) => setFilterLevel(e.target.value)}
                      className="px-3 py-2 bg-black border border-white/10 rounded text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="all">All Severities</option>
                      <option value="INFO">INFO</option>
                      <option value="DEBUG">DEBUG</option>
                      <option value="WARN">WARN</option>
                      <option value="ERROR">ERROR</option>
                      <option value="SECURITY">SECURITY</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[10px] text-neutral-500 uppercase">Search Logs (Sub-string match):</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Enter keyword query..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-2 pl-9 bg-black border border-white/10 rounded text-white focus:outline-none focus:border-orange-500 placeholder-neutral-700 animate-none"
                      />
                      <Search className="w-3.5 h-3.5 text-neutral-600 absolute left-3 top-3" />
                    </div>
                  </div>
                </div>

                {/* Central Console Terminal Output Grid */}
                <div className="border border-white/10 rounded bg-black overflow-hidden">
                  <div className="bg-white/5 px-4 py-2 text-[10px] font-mono text-neutral-500 flex justify-between items-center border-b border-white/10">
                    <span>AGGREGATED TELEMETRY FEED (SORTED DESCENDING BY TIMESTAMP)</span>
                    <span className="text-orange-500 tracking-wider">OK</span>
                  </div>

                  <div className="max-h-[350px] overflow-y-auto divide-y divide-white/5 font-mono text-xs">
                    {opsLogs.length === 0 ? (
                      <div className="p-8 text-center text-neutral-600 italic">
                        No telemetry packets found matching the current filtration query.
                      </div>
                    ) : (
                      opsLogs.map((log) => {
                        const isErr = log.level === "ERROR";
                        const isWarn = log.level === "WARN";
                        const isSec = log.level === "SECURITY";

                        return (
                          <div key={log.id} className="p-3 bg-[#020202] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.02]">
                            <div className="flex items-start gap-3">
                              <span className="text-[10px] text-neutral-600 shrink-0 mt-0.5">{new Date(log.timestamp).toLocaleTimeString()}</span>
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-2">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-black tracking-widest border uppercase ${isErr ? "bg-red-950 text-red-400 border-red-900 animate-pulse" : isSec ? "bg-orange-950 text-orange-400 border-orange-900" : isWarn ? "bg-amber-950 text-amber-400 border-amber-850" : "bg-zinc-900 text-neutral-300 border-neutral-800"}`}>
                                    {log.level}
                                  </span>
                                  <span className="text-[10px] text-neutral-500 uppercase tracking-wider">SERVICE: {log.service}</span>
                                </div>
                                <p className="text-neutral-300 leading-relaxed text-xs">{log.message}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Quick Add Custom Simulated Client Event */}
                <form onSubmit={triggerAddCustomLog} className="border-t border-white/10 pt-4 flex flex-col md:flex-row items-center gap-3 font-mono text-xs">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest shrink-0">ADD CLIENT EVENT TO CENTRAL FEED:</span>
                  <select
                    value={customLogLevel}
                    onChange={(e) => setCustomLogLevel(e.target.value)}
                    className="px-3 py-1.5 bg-black border border-white/10 rounded text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="INFO">INFO</option>
                    <option value="DEBUG">DEBUG</option>
                    <option value="WARN">WARN</option>
                    <option value="ERROR">ERROR</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Enter custom telemetry message to stream to aggregator..."
                    value={customLogMsg}
                    onChange={(e) => setCustomLogMsg(e.target.value)}
                    className="flex-grow px-3 py-1.5 bg-black border border-white/10 rounded text-white focus:outline-none focus:border-orange-500 placeholder-neutral-700 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-black font-black uppercase rounded text-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    ADD PACKET
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Credentials */}
      <footer id="aetherion-footer" className="border-t border-white/10 bg-black px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-neutral-500">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-4 h-4 text-orange-500" />
          <span>Isanusi Sasemavundleni &copy; 2026 // Seer of the Hare Clan Legacy Project</span>
        </div>
        <div className="flex gap-4">
          <span className="uppercase tracking-widest text-[10px]">COGNITIVE CORE SECURED BY INTEGRATED REPLICAS</span>
        </div>
      </footer>
    </div>
  );
}
