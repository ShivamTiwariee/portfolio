import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  variant: ProjectItem['visualVariant'];
  compact?: boolean;
}

export function ProjectVisual({ variant, compact = false }: ProjectVisualProps) {
  return (
    <div
      className={`ui-preview ui-preview--${variant}${
        compact ? ' is-compact' : ''
      }`}
      aria-hidden="true"
    >
      {variant === 'crm' && (
        <div className="ui-shell">
          <div className="ui-topbar">
            <span className="ui-app-name">TVS CRM · Enterprise Portal</span>
            <span className="ui-app-meta">RBAC Active</span>
          </div>
          <div className="ui-body-grid">
            <div className="ui-sidebar">
              <span className="ui-nav-item is-selected">Pipeline</span>
              <span className="ui-nav-item">Dealers</span>
              <span className="ui-nav-item">Roles</span>
              <span className="ui-nav-item">Logs</span>
            </div>
            <div className="ui-workspace">
              <div className="ui-kpi-row">
                <div className="ui-kpi-box">
                  <span className="ui-kpi-label">Leads</span>
                  <span className="ui-kpi-val tabular-nums">1,482</span>
                </div>
                <div className="ui-kpi-box">
                  <span className="ui-kpi-label">Conv.</span>
                  <span className="ui-kpi-val is-accent tabular-nums">34.8%</span>
                </div>
                <div className="ui-kpi-box">
                  <span className="ui-kpi-label">Tiers</span>
                  <span className="ui-kpi-val tabular-nums">12</span>
                </div>
              </div>
              <div className="ui-table">
                <div className="ui-table-row ui-table-head">
                  <span>Account</span>
                  <span>Team</span>
                  <span>Status</span>
                </div>
                <div className="ui-table-row">
                  <span>TVS West</span>
                  <span>Zone Lead</span>
                  <span className="ui-status-ok">Approved</span>
                </div>
                <div className="ui-table-row">
                  <span>Apex Fleet</span>
                  <span>Partner</span>
                  <span className="ui-status-ok">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'insurance' && (
        <div className="ui-shell">
          <div className="ui-topbar">
            <span className="ui-app-name">Harita Insurance Broking</span>
            <span className="ui-app-meta">Quote Engine</span>
          </div>
          <div className="ui-split-2">
            <div className="ui-panel-col">
              <span className="ui-col-title">Risk Intake</span>
              <div className="ui-field-preview">
                <span className="ui-field-k">Type</span>
                <span className="ui-field-v">Commercial</span>
              </div>
              <div className="ui-field-preview">
                <span className="ui-field-k">Cover</span>
                <span className="ui-field-v tabular-nums">₹50 L</span>
              </div>
              <div className="ui-cta-mock">Match Policies</div>
            </div>

            <div className="ui-panel-col">
              <span className="ui-col-title">Recommended</span>
              <div className="ui-quote-card is-best">
                <div className="ui-quote-top">
                  <span className="ui-quote-name">Shield Plus</span>
                  <span className="ui-quote-price tabular-nums">₹18.4k</span>
                </div>
                <span className="ui-quote-sub">Zero deductible · Fast issue</span>
              </div>
              <div className="ui-quote-card">
                <div className="ui-quote-top">
                  <span className="ui-quote-name">Standard</span>
                  <span className="ui-quote-price tabular-nums">₹14.9k</span>
                </div>
                <span className="ui-quote-sub">Core transit coverage</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'wealth' && (
        <div className="ui-shell">
          <div className="ui-topbar">
            <span className="ui-app-name">MyWPlan · Wealth Ledger</span>
            <span className="ui-app-meta">FY 2024–26</span>
          </div>
          <div className="ui-kpi-row">
            <div className="ui-kpi-box">
              <span className="ui-kpi-label">Assets</span>
              <span className="ui-kpi-val tabular-nums">₹24.8 L</span>
            </div>
            <div className="ui-kpi-box">
              <span className="ui-kpi-label">Policies</span>
              <span className="ui-kpi-val is-accent tabular-nums">₹1.2 Cr</span>
            </div>
            <div className="ui-kpi-box">
              <span className="ui-kpi-label">Growth</span>
              <span className="ui-kpi-val is-accent tabular-nums">+14.2%</span>
            </div>
          </div>
          <div className="ui-chart-box">
            <div className="ui-chart-head">
              <span>Wealth &amp; Coverage Curve</span>
              <span className="ui-status-ok tabular-nums">Synced</span>
            </div>
            <svg viewBox="0 0 460 88" fill="none" className="ui-mini-chart">
              <line x1="0" y1="20" x2="460" y2="20" className="ui-grid-line" />
              <line x1="0" y1="50" x2="460" y2="50" className="ui-grid-line" />
              <line x1="0" y1="80" x2="460" y2="80" className="ui-grid-line" />
              <path
                d="M12 74 C90 68, 145 52, 210 46 C280 40, 345 24, 448 12"
                strokeWidth="2.6"
                strokeLinecap="round"
                className="pv-stroke-accent"
              />
              <path
                d="M12 78 C98 74, 165 66, 240 60 C320 55, 388 46, 448 38"
                strokeWidth="1.8"
                strokeDasharray="5 5"
                strokeLinecap="round"
                className="pv-stroke-muted"
              />
              <circle cx="210" cy="46" r="4" className="pv-dot-accent" />
              <circle cx="448" cy="12" r="4.5" className="pv-dot-accent" />
            </svg>
          </div>
        </div>
      )}

      {variant === 'audition' && (
        <div className="ui-shell">
          <div className="ui-topbar">
            <span className="ui-app-name">BookMyAudition · Casting</span>
            <span className="ui-app-meta">Virtual Room</span>
          </div>
          <div className="ui-split-2">
            <div className="ui-stage-card">
              <div className="ui-stage-video">
                <span className="ui-rec-tag">Remote Take</span>
                <div className="ui-play-circle">▶</div>
                <span className="ui-stage-role">Feature Film · Lead</span>
              </div>
              <div className="ui-stage-foot">
                <span>Mumbai</span>
                <span className="ui-status-ok">Confirmed</span>
              </div>
            </div>

            <div className="ui-panel-col">
              <span className="ui-col-title">Audition Slots</span>
              <div className="ui-slot-row is-selected">
                <span className="tabular-nums">10:30 AM</span>
                <span>Studio A</span>
              </div>
              <div className="ui-slot-row">
                <span className="tabular-nums">12:00 PM</span>
                <span>Virtual 2</span>
              </div>
              <div className="ui-slot-row">
                <span className="tabular-nums">03:15 PM</span>
                <span>Callback</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'pharmacy' && (
        <div className="ui-shell">
          <div className="ui-topbar">
            <span className="ui-app-name">TrueTab · Online Pharmacy</span>
            <span className="ui-app-meta">Rx Refills</span>
          </div>
          <div className="ui-kpi-row">
            <div className="ui-kpi-box">
              <span className="ui-kpi-label">Rx Status</span>
              <span className="ui-kpi-val is-accent">Verified</span>
            </div>
            <div className="ui-kpi-box">
              <span className="ui-kpi-label">Next Refill</span>
              <span className="ui-kpi-val tabular-nums">14 Days</span>
            </div>
            <div className="ui-kpi-box">
              <span className="ui-kpi-label">Care Plan</span>
              <span className="ui-kpi-val">Covered</span>
            </div>
          </div>
          <div className="ui-table">
            <div className="ui-table-row ui-table-head">
              <span>Prescription</span>
              <span>Cadence</span>
              <span>Status</span>
            </div>
            <div className="ui-table-row">
              <span>Cardio Care</span>
              <span>Monthly</span>
              <span className="ui-status-ok">Dispatched</span>
            </div>
            <div className="ui-table-row">
              <span>Vitamin D3</span>
              <span>Weekly</span>
              <span className="ui-status-ok">Covered</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
