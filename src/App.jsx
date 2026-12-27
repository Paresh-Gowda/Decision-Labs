import React, { useMemo, useState } from "react";
import { NavLink, Route, Routes, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Download,
  FileText,
  FlaskConical,
  Gauge,
  History as HistoryIcon,
  LayoutDashboard,
  Plus,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Wrench,
  Store,
  X,
} from "lucide-react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { templates, money } from "./data/templates";
import { runSimulation, SCENARIOS } from "./lib/simulation";
import { getRecords, saveRecord, updateRecord } from "./lib/storage";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
);
const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/new", label: "New analysis", icon: Plus },
  { to: "/history", label: "Decision history", icon: HistoryIcon },
  { to: "/calibration", label: "Calibration", icon: Target },
];

const templateIcons = {
  event: CalendarDays,
  purchase: Wrench,
  business: Store,
};

function TemplateIcon({ type, size = 18 }) {
  const Icon = templateIcons[type] || BarChart3;
  return <Icon size={size} aria-hidden="true" />;
}

function Shell({ children }) {
  const [helpOpen, setHelpOpen] = useState(false);
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <FlaskConical size={21} />
          </div>
          <div>
            <strong>
              decision<span>labs</span>
            </strong>
            <small>THINK IN POSSIBILITIES</small>
          </div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              aria-label={label}
              title={label}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="side-tip">
            <div className="tip-icon">
              <Sparkles size={16} />
            </div>
            <strong>Better decisions start with better questions.</strong>
            <p>
              Explore the range. Understand the risk. Choose with confidence.
            </p>
          </div>
          <button
            className="nav-link help-link"
            aria-label="How it works"
            aria-expanded={helpOpen}
            onClick={() => setHelpOpen(!helpOpen)}
          >
            <CircleHelp size={18} /> How it works <ChevronDown size={14} />
          </button>
          {helpOpen && (
            <div className="help-pop">
              Enter low, likely and high estimates. Decision Labs runs 10,000
              seeded scenarios and shows the range of possible outcomes.
            </div>
          )}
          <div className="profile">
            <div className="avatar">DL</div>
            <div>
              <strong>Decision Labs</strong>
              <small>Local workspace</small>
            </div>
            <Settings2 size={17} />
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <b>Decision intelligence</b>
          </div>
          <div className="top-actions">
            <span className="local-pill">
              <span /> Saved locally
            </span>
            <div className="top-avatar">DL</div>
          </div>
        </header>
        {children}

        <footer className="app-footer">
          <span className="footer-left">
            <strong>Decision Labs</strong>
            <span> · Think in possibilities.</span>
          </span>

          <span className="footer-right">© Paresh R. All rights reserved.</span>
        </footer>
      </main>
    </div>
  );
}

function PageHead({ eyebrow, title, description, action }) {
  return (
    <div className="page-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
function StatCard({ label, value, note, icon: Icon, tone = "blue" }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={19} />
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function Overview() {
  const records = getRecords();
  const latest = records[0];
  const totalRuns = records.length;
  return (
    <div className="page-wrap">
      <PageHead
        eyebrow="YOUR DECISION WORKSPACE"
        title="See the possibilities."
        description="Turn uncertain estimates into decisions you can explain and stand behind."
        action={
          <NavLink to="/new" className="primary-btn">
            <Plus size={17} /> New analysis
          </NavLink>
        }
      />
      <section className="hero-banner">
        <div className="hero-copy">
          <h2>
            Don't just plan for
            <br />
            <em>one outcome.</em>
          </h2>
          <p>
            Explore 10,000 possible futures. Understand what could go wrong,
            what could go right, and what matters most.
          </p>
          <NavLink to="/new" className="hero-btn">
            Run your first analysis <ArrowRight size={16} />
          </NavLink>
        </div>
        <div className="hero-visual">
          <div className="preview-head">
            <div>
              <strong>Outcome distribution</strong>
              <small>Illustrative example</small>
            </div>
            <BarChart3 size={20} aria-hidden="true" />
          </div>
          <div className="preview-plot" aria-hidden="true">
            {[
              8, 14, 22, 34, 48, 65, 78, 92, 100, 94, 80, 63, 46, 30, 18, 10, 5,
            ].map((height, i) => (
              <span
                key={i}
                className="preview-bar"
                style={{ "--height": `${height}%`, "--i": i }}
              />
            ))}
          </div>
          <div className="preview-axis">
            <span>Lower outcomes</span>
            <span>Higher outcomes</span>
          </div>
        </div>
      </section>
      <div className="section-row">
        <div>
          <h2 className="section-title">Your workspace at a glance</h2>
          <p className="section-sub">A snapshot of your decision activity.</p>
        </div>
        <span className="updated-label">
          <span /> Live workspace
        </span>
      </div>
      <div className="stats-grid">
        <StatCard
          label="DECISIONS ANALYSED"
          value={totalRuns}
          note="Saved in this browser"
          icon={BarChart3}
        />
        <StatCard
          label="SCENARIOS PER RUN"
          value="10,000"
          note="Reproducible simulations"
          icon={Activity}
          tone="violet"
        />
        <StatCard
          label="TEMPLATES READY"
          value="03"
          note="Built for real decisions"
          icon={BookOpen}
          tone="amber"
        />
        <StatCard
          label="ACTUALS RECORDED"
          value={records.filter((r) => r.actual != null).length}
          note="Outcomes calibrated"
          icon={Target}
          tone="green"
        />
      </div>
      <div className="lower-grid">
        <section className="panel recent-panel">
          <div className="panel-head">
            <div>
              <h3>Recent decisions</h3>
              <p>Your latest simulation runs.</p>
            </div>
            <NavLink to="/history" className="text-link">
              View history <ArrowRight size={14} />
            </NavLink>
          </div>
          {records.length ? (
            records.slice(0, 4).map((r) => (
              <div className="recent-row" key={r.id}>
                <div className="recent-icon">
                  <TemplateIcon type={r.template} />
                </div>
                <div className="recent-info">
                  <strong>{r.title}</strong>
                  <small>
                    {templates[r.template]?.name} ·{" "}
                    {new Date(r.createdAt).toLocaleDateString("en-IN")}
                  </small>
                </div>
                <div className="recent-result">
                  <strong
                    className={r.bestMedian >= 0 ? "positive" : "negative"}
                  >
                    {money(r.bestMedian)}
                  </strong>
                  <small>Median outcome</small>
                </div>
                <span className="status-chip">Complete</span>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <BarChart3 size={22} />
              </div>
              <strong>No decisions yet</strong>
              <p>Your completed analyses will appear here.</p>
              <NavLink to="/new" className="text-link">
                Create an analysis <ArrowRight size={14} />
              </NavLink>
            </div>
          )}
        </section>
        <section className="panel quick-panel">
          <div className="panel-head">
            <div>
              <h3>Start with a template</h3>
              <p>Pick a decision type to get moving.</p>
            </div>
          </div>
          {Object.entries(templates).map(([key, t]) => (
            <NavLink
              key={key}
              to={`/new?template=${key}`}
              className="template-mini"
            >
              <span className="template-emoji">
                <TemplateIcon type={key} />
              </span>
              <span>
                <strong>{t.name}</strong>
                <small>{t.description}</small>
              </span>
              <ArrowRight size={16} />
            </NavLink>
          ))}
        </section>
      </div>
      <div className="footnote">
        <ShieldCheck size={14} /> Your data stays in this browser. No account or
        external service required.
      </div>
    </div>
  );
}

function NewAnalysis() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const [templateKey, setTemplateKey] = useState(
    templates[params.get("template")] ? params.get("template") : "event",
  );
  const template = templates[templateKey];
  const [title, setTitle] = useState("");
  const [seed, setSeed] = useState("20261110");
  const [inputs, setInputs] = useState(template.inputs);
  const [options, setOptions] = useState([
    { id: 1, name: "Option A" },
    { id: 2, name: "Option B" },
  ]);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const changeTemplate = (key) => {
    setTemplateKey(key);
    setInputs(templates[key].inputs);
    setError("");
  };
  const changeInput = (id, field, value) =>
    setInputs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  const addOption = () => {
    if (options.length < 3)
      setOptions((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: `Option ${String.fromCharCode(65 + prev.length)}`,
        },
      ]);
  };
  const updateOption = (id, name) =>
    setOptions((prev) => prev.map((o) => (o.id === id ? { ...o, name } : o)));
  const handleRun = () => {
    const invalid = inputs.find(
      (i) =>
        ![i.low, i.likely, i.high].every((v) => Number.isFinite(Number(v))) ||
        Number(i.low) > Number(i.likely) ||
        Number(i.likely) > Number(i.high),
    );
    if (invalid) {
      setError(
        `Check ${invalid.label}: values must follow low ≤ likely ≤ high.`,
      );
      return;
    }
    if (!options.length) {
      setError("Add at least one option to compare.");
      return;
    }
    setRunning(true);
    setError("");
    window.setTimeout(() => {
      const normalized = inputs.map((i) => ({
        ...i,
        low: Number(i.low),
        likely: Number(i.likely),
        high: Number(i.high),
      }));
      const results = runSimulation({
        template: templateKey,
        inputs: normalized,
        options,
        seed: Number(seed) || 1,
      });
      const best = [...results].sort((a, b) => b.median - a.median)[0];
      const record = {
        id: crypto.randomUUID(),
        title: title.trim() || `${template.name} analysis`,
        template: templateKey,
        inputs: normalized,
        options,
        seed: Number(seed) || 1,
        results: results.map(({ sorted, ...rest }) => rest),
        bestMedian: best.median,
        createdAt: new Date().toISOString(),
        actual: null,
      };
      saveRecord(record);
      sessionStorage.setItem("decision-labs-current", JSON.stringify(record));
      setRunning(false);
      navigate(`/results/${record.id}`);
    }, 80);
  };
  return (
    <div className="page-wrap">
      <PageHead
        eyebrow="NEW SIMULATION"
        title="Build your decision."
        description="Give uncertainty a range. We'll explore 10,000 possible outcomes."
        action={
          <NavLink to="/" className="ghost-btn">
            Cancel
          </NavLink>
        }
      />
      <div className="analysis-layout">
        <div className="analysis-main">
          <section className="panel form-panel">
            <div className="step-heading">
              <span className="step-number">01</span>
              <div>
                <h3>Choose your decision type</h3>
                <p>Start with a template that matches what you're planning.</p>
              </div>
            </div>
            <div className="template-grid">
              {Object.entries(templates).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => changeTemplate(key)}
                  aria-pressed={templateKey === key}
                  className={`template-card ${templateKey === key ? "selected" : ""}`}
                >
                  <span className="template-emoji">
                    <TemplateIcon type={key} />
                  </span>
                  <strong>{t.name}</strong>
                  <small>{t.description}</small>
                  {templateKey === key && (
                    <span className="selected-check">
                      <Check size={12} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="field-block">
              <label htmlFor="decision-title">
                Give this analysis a name <span>OPTIONAL</span>
              </label>
              <input
                id="decision-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Annual cultural fest 2027"
              />
            </div>
          </section>
          <section className="panel form-panel">
            <div className="step-heading">
              <span className="step-number">02</span>
              <div>
                <h3>Set your uncertainty ranges</h3>
                <p>
                  For each estimate, enter a low, most likely and high value.
                </p>
              </div>
            </div>
            <div className="range-head">
              <span>INPUT / ESTIMATE</span>
              <span>LOW (₹)</span>
              <span>MOST LIKELY (₹)</span>
              <span>HIGH (₹)</span>
            </div>
            {inputs.map((input, index) => (
              <div className="range-row" key={input.id}>
                <div className="range-label">
                  <span className={`range-dot ${input.type}`} />
                  <strong>{input.label}</strong>
                  <small>
                    {input.type === "revenue"
                      ? "Income / benefit"
                      : "Expense / cost"}
                  </small>
                </div>
                {["low", "likely", "high"].map((field) => (
                  <label className="range-input" key={field}>
                    <span>
                      {field === "likely"
                        ? "Most likely (₹)"
                        : field === "low"
                          ? "Low (₹)"
                          : "High (₹)"}
                    </span>
                    <input
                      aria-label={`${input.label} ${field}`}
                      type="number"
                      min="0"
                      value={input[field]}
                      onChange={(e) =>
                        changeInput(input.id, field, e.target.value)
                      }
                    />
                  </label>
                ))}
              </div>
            ))}
            <div className="range-hint">
              <CircleHelp size={15} /> Use realistic ranges, not just your best
              guess. All amounts are in Indian rupees (₹).
            </div>
          </section>
          <section className="panel form-panel">
            <div className="step-heading">
              <span className="step-number">03</span>
              <div>
                <h3>Compare your options</h3>
                <p>Run up to three alternatives side by side.</p>
              </div>
            </div>
            <div className="option-list">
              {options.map((option, index) => (
                <div className="option-row" key={option.id}>
                  <div className="option-badge">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <input
                    value={option.name}
                    onChange={(e) => updateOption(option.id, e.target.value)}
                    aria-label={`Option ${index + 1} name`}
                  />
                  {options.length > 1 && (
                    <button
                      className="remove-btn"
                      onClick={() =>
                        setOptions((prev) =>
                          prev.filter((o) => o.id !== option.id),
                        )
                      }
                      aria-label="Remove option"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {options.length < 3 && (
              <button className="add-option" onClick={addOption}>
                <Plus size={15} /> Add another option
              </button>
            )}
          </section>
        </div>
        <aside className="analysis-aside">
          <div className="panel run-panel">
            <div className="run-icon">
              <FlaskConical size={22} />
            </div>
            <h3>Ready to explore?</h3>
            <p>
              Your simulation will run 10,000 scenarios for every option, using
              a reproducible random seed.
            </p>
            <label htmlFor="seed">SIMULATION SEED</label>
            <input
              id="seed"
              type="number"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
            />
            <div className="seed-note">
              <RefreshCw size={13} /> Same inputs + same seed = same results
            </div>
            {error && <div className="error-msg">{error}</div>}
            <button
              className="primary-btn full-btn"
              onClick={handleRun}
              disabled={running}
            >
              {running ? (
                <>
                  <span className="spinner" /> Running scenarios...
                </>
              ) : (
                <>
                  Run simulation <ArrowRight size={16} />
                </>
              )}
            </button>
            <div className="run-includes">
              <strong>WHAT YOU'LL GET</strong>
              <span>
                <Check size={14} /> Chance of loss & outcome range
              </span>
              <span>
                <Check size={14} /> Sensitivity ranking
              </span>
              <span>
                <Check size={14} /> Side-by-side comparison
              </span>
              <span>
                <Check size={14} /> Reproducible decision memo
              </span>
            </div>
          </div>
          <div className="aside-note">
            <ShieldCheck size={16} />
            <span>
              <strong>Private by design</strong>
              <br />
              Your analysis is stored locally in this browser.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Results({ id }) {
  const navigate = useNavigate();
  const [record, setRecord] = useState(
    () =>
      getRecords().find((r) => r.id === id) ||
      JSON.parse(sessionStorage.getItem("decision-labs-current") || "null"),
  );
  const [active, setActive] = useState(0);
  const result = record?.results?.[active];
  const distribution = useMemo(() => {
    if (!result?.outcomes?.length)
      return { labels: [], negative: [], nonnegative: [] };
    const min = Math.min(...result.outcomes),
      max = Math.max(...result.outcomes),
      bins = 18,
      width = (max - min || 1) / bins,
      negative = Array(bins).fill(0),
      nonnegative = Array(bins).fill(0);
    // Display-only binning: keep the same simulated outcomes, but color by actual sign.
    result.outcomes.forEach((v) => {
      const index = Math.min(bins - 1, Math.floor((v - min) / width));
      (v < 0 ? negative : nonnegative)[index]++;
    });
    return {
      labels: negative.map((_, i) => money(min + (i + 0.5) * width)),
      negative,
      nonnegative,
    };
  }, [result]);
  if (!record || !result)
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <strong>Analysis not found</strong>
          <p>This decision may have been cleared from this browser.</p>
          <NavLink to="/history" className="text-link">
            Back to history
          </NavLink>
        </div>
      </div>
    );
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#193b31",
        titleColor: "#f8faf5",
        bodyColor: "#e7efe3",
        padding: 11,
        cornerRadius: 6,
        callbacks: {
          title: (items) => (items[0] ? `Bin near ${items[0].label}` : ""),
          label: (c) =>
            `${c.dataset.label}: ${c.raw.toLocaleString("en-IN")} scenarios`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
        border: { color: "#d9dfd7" },
        ticks: {
          maxTicksLimit: 6,
          color: "#626d66",
          font: { size: 11 },
          maxRotation: 0,
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: { color: "#e8ebe5" },
        border: { display: false },
        ticks: { color: "#626d66", font: { size: 11 } },
      },
    },
  };
  const downloadPDF = async () => {
    const { default: jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Decision Labs — Decision Memo", 14, 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Decision: ${record.title}`, 14, 31);
    doc.text(
      `Template: ${templates[record.template].name} | Seed: ${record.seed} | Scenarios: ${SCENARIOS.toLocaleString()}`,
      14,
      39,
    );
    let y = 52;
    doc.setFont("helvetica", "bold");
    doc.text("INPUT RANGES", 14, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    record.inputs.forEach((input) => {
      doc.text(
        `${input.label}: ${money(input.low)} / ${money(input.likely)} / ${money(input.high)}`,
        14,
        y,
      );
      y += 5;
    });
    y += 4;
    record.results.forEach((r, i) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }
      doc.setFont("helvetica", "bold");
      doc.text(r.name, 14, y);
      y += 7;
      doc.setFont("helvetica", "normal");
      doc.text(
        `Median: ${money(r.median)}   Mean: ${money(r.mean)}   Chance of loss: ${r.lossProbability.toFixed(1)}%`,
        14,
        y,
      );
      y += 6;
      doc.text(
        `Downside (5th percentile): ${money(r.p05)}   Upside (95th percentile): ${money(r.p95)}`,
        14,
        y,
      );
      y += 6;
      if (r.sensitivity?.length) {
        doc.text(
          `Top driver: ${r.sensitivity[0].label} (${money(r.sensitivity[0].swing)} swing)`,
          14,
          y,
        );
        y += 8;
      } else y += 4;
    });
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(9);
    doc.text(
      "Reproducibility: use the same inputs and seed to reproduce this simulation.",
      14,
      y,
    );
    doc.save("decision-labs-memo.pdf");
  };
  return (
    <div className="page-wrap">
      <PageHead
        eyebrow="SIMULATION RESULTS"
        title="Your outcomes, explored."
        description={`${record.title} · ${new Date(record.createdAt).toLocaleString("en-IN")}`}
        action={
          <button className="primary-btn" onClick={downloadPDF}>
            <Download size={16} /> Export decision memo
          </button>
        }
      />
      <div className="results-topline">
        <div className="result-success">
          <span>
            <Check size={13} />
          </span>{" "}
          Simulation complete <i /> 10,000 scenarios per option <i /> Seed:{" "}
          {record.seed}
        </div>
        <button className="text-link" onClick={() => navigate("/new")}>
          Run another <ArrowRight size={14} />
        </button>
      </div>
      <div className="panel option-tabs">
        {record.results.map((r, i) => (
          <button
            key={r.id || i}
            className={active === i ? "active" : ""}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <span className="option-dot">{String.fromCharCode(65 + i)}</span>
            {r.name}
          </button>
        ))}
      </div>
      <div className="insight-banner">
        <div className="insight-symbol">
          <Sparkles size={20} />
        </div>
        <div>
          <strong>
            {result.lossProbability < 20
              ? "A relatively resilient outcome"
              : result.lossProbability < 50
                ? "A decision with meaningful downside risk"
                : "A high-risk outcome worth revisiting"}
          </strong>
          <p>
            {result.name} has a <b>{result.lossProbability.toFixed(1)}%</b>{" "}
            chance of a negative outcome. Its median result is{" "}
            <b>{money(result.median)}</b>.
          </p>
        </div>
      </div>
      <div className="result-stats">
        <StatCard
          label="CHANCE OF LOSS"
          value={`${result.lossProbability.toFixed(1)}%`}
          note="Scenarios below ₹0"
          icon={result.lossProbability >= 50 ? ArrowDownRight : ShieldCheck}
          tone={result.lossProbability >= 50 ? "amber" : "green"}
        />
        <StatCard
          label="MEDIAN OUTCOME"
          value={money(result.median)}
          note="The middle scenario"
          icon={Gauge}
          tone="blue"
        />
        <StatCard
          label="DOWNSIDE · 5TH PERCENTILE"
          value={money(result.p05)}
          note="A difficult, but plausible case"
          icon={ArrowDownRight}
          tone="rose"
        />
        <StatCard
          label="UPSIDE · 95TH PERCENTILE"
          value={money(result.p95)}
          note="A strong, plausible case"
          icon={ArrowUpRight}
          tone="green"
        />
      </div>
      <div className="results-grid">
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Outcome distribution</h3>
              <p>How the 10,000 simulated outcomes are spread.</p>
            </div>
            <span className="chart-tag">10K SCENARIOS</span>
          </div>
          <div className="histogram">
            <Bar
              data={{
                labels: distribution.labels,
                datasets: [
                  {
                    label: "Negative outcomes",
                    data: distribution.negative,
                    backgroundColor: "#bd714d",
                    borderRadius: 2,
                    borderSkipped: false,
                    barPercentage: 0.94,
                    categoryPercentage: 0.92,
                  },
                  {
                    label: "Non-negative outcomes",
                    data: distribution.nonnegative,
                    backgroundColor: "#377a5a",
                    borderRadius: 2,
                    borderSkipped: false,
                    barPercentage: 0.94,
                    categoryPercentage: 0.92,
                  },
                ],
              }}
              options={chartOptions}
            />
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-risk" /> Negative outcomes
            </span>
            <span>
              <i className="legend-gain" /> Non-negative outcomes
            </span>
          </div>
        </section>
        <section className="panel sensitivity-panel">
          <div className="panel-head">
            <div>
              <h3>Which guess matters most?</h3>
              <p>Impact of moving one estimate from low to high.</p>
            </div>
          </div>
          <div className="sensitivity-list">
            {result.sensitivity.map((s, i) => (
              <div className="sensitivity-item" key={s.label}>
                <div className="sensitivity-meta">
                  <span>
                    <b>{String(i + 1).padStart(2, "0")}</b> {s.label}
                  </span>
                  <strong>{money(s.swing)}</strong>
                </div>
                <div className="sensitivity-track">
                  <span
                    style={{
                      width: `${Math.max(3, (s.swing / (result.sensitivity[0]?.swing || 1)) * 100)}%`,
                    }}
                  />
                </div>
                <small>{s.direction}</small>
              </div>
            ))}
          </div>
          <div className="sensitivity-tip">
            <Sparkles size={15} /> Focus attention on{" "}
            <b>{result.sensitivity[0]?.label}</b> first.
          </div>
        </section>
      </div>
      <section className="panel compare-panel">
        <div className="panel-head">
          <div>
            <h3>Compare all options</h3>
            <p>One view. Different possibilities.</p>
          </div>
          <span className="chart-tag">MEDIAN OUTCOME</span>
        </div>
        <div className="compare-table">
          <div className="compare-row compare-head">
            <span>OPTION</span>
            <span>MEDIAN</span>
            <span>CHANCE OF LOSS</span>
            <span>5TH PERCENTILE</span>
            <span>95TH PERCENTILE</span>
          </div>
          {record.results.map((r, i) => (
            <div
              className={`compare-row ${i === active ? "current" : ""}`}
              key={i}
            >
              <span>
                <i className="option-dot">{String.fromCharCode(65 + i)}</i>
                <b>{r.name}</b>
                {i === active && <small>Viewing</small>}
              </span>
              <strong className={r.median >= 0 ? "positive" : "negative"}>
                {money(r.median)}
              </strong>
              <b>{r.lossProbability.toFixed(1)}%</b>
              <span>{money(r.p05)}</span>
              <span>{money(r.p95)}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="results-footer">
        <span>
          <ShieldCheck size={15} /> Results are reproducible with the same
          inputs and seed.
        </span>
        <button className="ghost-btn" onClick={() => navigate("/history")}>
          View decision history <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function History() {
  const [records, setRecords] = useState(getRecords());
  const [query, setQuery] = useState("");
  const filtered = records.filter((r) =>
    r.title.toLowerCase().includes(query.toLowerCase()),
  );
  const remove = (id) => {
    const next = records.filter((r) => r.id !== id);
    localStorage.setItem("decision-labs-records-v1", JSON.stringify(next));
    setRecords(next);
  };
  return (
    <div className="page-wrap">
      <PageHead
        eyebrow="YOUR WORK, IN ONE PLACE"
        title="Decision history."
        description="Revisit your simulations, compare outcomes and keep learning."
        action={
          <NavLink to="/new" className="primary-btn">
            <Plus size={16} /> New analysis
          </NavLink>
        }
      />
      <section className="panel history-panel">
        <div className="history-toolbar">
          <div>
            <h3>
              Saved analyses{" "}
              <span className="count-pill">{records.length}</span>
            </h3>
            <p>Stored in this browser only.</p>
          </div>
          <input
            className="search-input"
            aria-label="Search decisions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search decisions..."
          />
        </div>
        {filtered.length ? (
          filtered.map((r) => (
            <div className="history-row" key={r.id}>
              <div className="recent-icon">
                <TemplateIcon type={r.template} />
              </div>
              <div className="recent-info">
                <strong>{r.title}</strong>
                <small>
                  {templates[r.template]?.name} ·{" "}
                  {new Date(r.createdAt).toLocaleString("en-IN")} · Seed{" "}
                  {r.seed}
                </small>
              </div>
              <div className="recent-result">
                <strong className={r.bestMedian >= 0 ? "positive" : "negative"}>
                  {money(r.bestMedian)}
                </strong>
                <small>Best median</small>
              </div>
              <NavLink className="small-outline" to={`/results/${r.id}`}>
                Open <ArrowRight size={13} />
              </NavLink>
              <button
                className="remove-btn"
                onClick={() => remove(r.id)}
                title="Delete analysis"
              >
                <X size={16} />
              </button>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <HistoryIcon size={22} />
            </div>
            <strong>
              {records.length
                ? "No matching decisions"
                : "Your history starts here"}
            </strong>
            <p>
              {records.length
                ? "Try another search term."
                : "Run an analysis and it will be saved here automatically."}
            </p>
            <NavLink to="/new" className="text-link">
              Start an analysis <ArrowRight size={14} />
            </NavLink>
          </div>
        )}
      </section>
      <div className="footnote">
        <ShieldCheck size={14} /> Clearing browser storage will remove locally
        saved analyses.
      </div>
    </div>
  );
}

function Calibration() {
  const [records, setRecords] = useState(getRecords());
  const [selected, setSelected] = useState(
    records.find((r) => r.actual == null)?.id || records[0]?.id || "",
  );
  const record = records.find((r) => r.id === selected);
  const [actual, setActual] = useState("");
  const [saved, setSaved] = useState(false);
  const submit = () => {
    if (actual === "" || !Number.isFinite(Number(actual))) return;
    updateRecord(selected, {
      actual: Number(actual),
      calibratedAt: new Date().toISOString(),
    });
    setRecords(getRecords());
    setSaved(true);
  };
  const calibrated = records.filter((r) => r.actual != null);
  return (
    <div className="page-wrap">
      <PageHead
        eyebrow="LEARN FROM WHAT HAPPENED"
        title="Close the loop."
        description="Compare your estimates with reality. Better base rates make better future decisions."
      />
      <div className="calibration-grid">
        <section className="panel calibration-form">
          <div className="step-heading">
            <span className="step-number">01</span>
            <div>
              <h3>Record an actual outcome</h3>
              <p>Choose a completed decision and enter its real result.</p>
            </div>
          </div>
          {records.length ? (
            <>
              <label className="field-label">SELECT A DECISION</label>
              <select
                value={selected}
                onChange={(e) => {
                  setSelected(e.target.value);
                  setSaved(false);
                }}
              >
                {records.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))}
              </select>
              {record && (
                <div className="calibration-context">
                  <span>
                    <TemplateIcon type={record.template} />
                  </span>
                  <div>
                    <strong>{record.title}</strong>
                    <small>Simulated median: {money(record.bestMedian)}</small>
                  </div>
                </div>
              )}
              <label className="field-label" htmlFor="actual-value">
                ACTUAL OUTCOME (₹)
              </label>
              <input
                id="actual-value"
                type="number"
                value={actual}
                onChange={(e) => {
                  setActual(e.target.value);
                  setSaved(false);
                }}
                placeholder="Enter final profit or loss"
              />
              <button
                className="primary-btn full-btn"
                disabled={!record || actual === ""}
                onClick={submit}
              >
                Save actual outcome <Check size={15} />
              </button>
              {saved && (
                <div className="success-msg">
                  <Check size={15} /> Actual outcome saved. Your calibration
                  record is updated.
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <strong>No saved decisions yet</strong>
              <p>Run a simulation before recording actual results.</p>
              <NavLink to="/new" className="text-link">
                Create an analysis <ArrowRight size={14} />
              </NavLink>
            </div>
          )}
        </section>
        <section className="panel calibration-info">
          <div className="calibration-art">
            <Target size={32} />
            <div className="target-ring ring-a" />
            <div className="target-ring ring-b" />
          </div>
          <h3>From estimates to evidence.</h3>
          <p>
            Every completed decision is a chance to improve your next forecast.
            Record what actually happened and compare it with the simulated
            range.
          </p>
          <div className="calibration-metrics">
            <div>
              <strong>{calibrated.length}</strong>
              <small>Actuals recorded</small>
            </div>
            <div>
              <strong>{records.length - calibrated.length}</strong>
              <small>Awaiting actuals</small>
            </div>
          </div>
        </section>
      </div>
      <section className="panel calibration-history">
        <div className="panel-head">
          <div>
            <h3>Calibration log</h3>
            <p>Recorded actual outcomes alongside simulated expectations.</p>
          </div>
        </div>
        {calibrated.length ? (
          calibrated.map((r) => (
            <div className="history-row" key={r.id}>
              <div className="recent-icon">
                <TemplateIcon type={r.template} />
              </div>
              <div className="recent-info">
                <strong>{r.title}</strong>
                <small>Simulated median: {money(r.bestMedian)}</small>
              </div>
              <div className="recent-result">
                <strong className={r.actual >= 0 ? "positive" : "negative"}>
                  {money(r.actual)}
                </strong>
                <small>Actual outcome</small>
              </div>
              <span
                className={`status-chip ${r.actual >= r.bestMedian ? "good" : "warn"}`}
              >
                {r.actual >= r.bestMedian ? "Above median" : "Below median"}
              </span>
            </div>
          ))
        ) : (
          <div className="empty-inline">No actual outcomes recorded yet.</div>
        )}
      </section>
    </div>
  );
}

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/new" element={<NewAnalysis />} />
        <Route path="/results/:id" element={<ResultRoute />} />
        <Route path="/history" element={<History />} />
        <Route path="/calibration" element={<Calibration />} />
        <Route path="*" element={<Overview />} />
      </Routes>
    </Shell>
  );
}
function ResultRoute() {
  const id = useParamsSafe();
  return <Results id={id} />;
}
function useParamsSafe() {
  return window.location.pathname.split("/").filter(Boolean).slice(-1)[0] || "";
}
