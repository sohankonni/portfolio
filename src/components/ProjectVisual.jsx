import { Activity, GitBranch, BarChart2 } from 'lucide-react';

export default function ProjectVisual({ type }) {
  if (type === 'predictive') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#171130] via-[#1c1642] to-[#101836] p-4 text-white">
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5" />
            AI4I 2020 SENSOR TELEMETRY
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
            Random Forest
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { label: 'Process Temp', val: '309.4 K' },
            { label: 'Torque', val: '42.8 Nm' },
            { label: 'Tool Wear', val: '184 min' },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"
            >
              <p className="text-[10px] text-violet-200/80">{metric.label}</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-white">{metric.val}</p>
            </div>
          ))}
        </div>

        <svg viewBox="0 0 320 56" className="mt-3 h-14 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M0 36 Q 28 12, 56 32 T 112 24 T 168 38 T 224 14 T 280 30 L 320 20"
            fill="none"
            stroke="url(#waveGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (type === 'clustering') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#1b123a] via-[#171640] to-[#0f1633] p-4 text-white">
        <div className="flex items-center justify-between text-[11px] font-mono text-violet-300">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5" />
            TRAFFIC CLUSTER MAP
          </span>
          <span className="rounded-full bg-violet-500/25 px-2 py-0.5 text-[10px] text-violet-200">
            DBSCAN + K-Means
          </span>
        </div>

        <svg viewBox="0 0 300 120" className="mt-2 h-32 w-full" aria-hidden="true">
          <circle cx="72" cy="52" r="28" fill="rgba(167,139,250,0.16)" stroke="rgba(167,139,250,0.5)" strokeDasharray="3 3" />
          <circle cx="64" cy="48" r="4" fill="#c4b5fd" />
          <circle cx="78" cy="56" r="4" fill="#a78bfa" />
          <circle cx="71" cy="40" r="3.5" fill="#ddd6fe" />
          <circle cx="84" cy="46" r="3.5" fill="#a78bfa" />

          <circle cx="164" cy="76" r="30" fill="rgba(96,165,250,0.16)" stroke="rgba(96,165,250,0.5)" strokeDasharray="3 3" />
          <circle cx="155" cy="72" r="4" fill="#60a5fa" />
          <circle cx="170" cy="80" r="4" fill="#93c5fd" />
          <circle cx="164" cy="65" r="3.5" fill="#bfdbfe" />
          <circle cx="176" cy="71" r="3.5" fill="#60a5fa" />

          <circle cx="240" cy="42" r="24" fill="rgba(34,211,238,0.16)" stroke="rgba(34,211,238,0.5)" strokeDasharray="3 3" />
          <circle cx="235" cy="38" r="4" fill="#22d3ee" />
          <circle cx="246" cy="46" r="4" fill="#67e8f9" />
          <circle cx="242" cy="31" r="3.5" fill="#a5f3fc" />

          <circle cx="118" cy="24" r="2.8" fill="#fb7185" />
          <circle cx="212" cy="98" r="2.8" fill="#fb7185" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#161538] via-[#181743] to-[#111c3a] p-4 text-white">
      <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
        <span className="inline-flex items-center gap-1.5">
          <BarChart2 className="h-3.5 w-3.5" />
          ACADEMIC KPI ANALYTICS
        </span>
        <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] text-cyan-200">
          Power BI • DAX
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {['Avg Marks', 'Attendance', 'Pass Rate'].map((label) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-2">
            <p className="text-[10px] text-violet-200/80">{label}</p>
            <div className="mt-1 h-1.5 w-12 rounded-full bg-brand-gradient" />
          </div>
        ))}
      </div>

      <div className="mt-4 flex h-16 items-end justify-between gap-2 px-1">
        {[58, 82, 68, 92, 74, 86, 64].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="w-full rounded-t-md bg-gradient-to-t from-violet-600/85 via-indigo-400/85 to-cyan-300/95"
          />
        ))}
      </div>
    </div>
  );
}
