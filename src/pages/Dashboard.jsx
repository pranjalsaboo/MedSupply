import { Link } from 'react-router-dom';
import {
  stats,
  stockAlerts,
  recentActivity,
  consumptionTrend,
  departmentStock,
} from '../data/mockData';
import { Package, Shirt, Radio, AlertTriangle, ArrowUpRight } from 'lucide-react';

export default function Dashboard() {
  const maxTrend = Math.max(...consumptionTrend.map((d) => d.value));
  const maxDept = Math.max(...departmentStock.map((d) => d.issued));

  return (
    <>
      <div className="hero-banner">
        <h3>MedSupply</h3>
        <p>
          Separate flows for consumables, uniforms, and RFID — connected on one
          inventory platform for web and mobile.
        </p>
        <div className="hero-actions">
          <Link to="/consumables" className="btn btn-primary">
            <Package size={16} /> Open Consumables
          </Link>
          <Link to="/uniforms" className="btn btn-secondary">
            <Shirt size={16} /> Uniform Dispatch
          </Link>
          <Link to="/rfid" className="btn btn-secondary">
            <Radio size={16} /> RFID Devices
          </Link>
        </div>
        <div className="mobile-hint">
          Prototype covers Module 1–5 · Cycler & Volume kept as open requirements
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Inventory</div>
          <div className="stat-value">{stats.totalItems.toLocaleString()}</div>
          <div className="stat-meta up">
            <ArrowUpRight size={14} /> {stats.rfidTagged} RFID-tagged
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Available Stock</div>
          <div className="stat-value">{stats.availableStock.toLocaleString()}</div>
          <div className="stat-meta">Across all categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Low-Stock Alerts</div>
          <div className="stat-value">{stats.lowStock}</div>
          <div className="stat-meta warn">
            <AlertTriangle size={14} /> Needs reorder
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Uniforms Issued</div>
          <div className="stat-value">{stats.uniformsIssued}</div>
          <div className="stat-meta">{stats.uniformsReturned} returned today</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Weekly Consumption</h3>
              <p>Consumables issued this week</p>
            </div>
          </div>
          <div className="panel-body">
            <div className="chart-bars">
              {consumptionTrend.map((d) => (
                <div className="chart-bar-col" key={d.day}>
                  <div
                    className="chart-bar"
                    style={{ height: `${(d.value / maxTrend) * 100}%` }}
                    title={`${d.value} units`}
                  />
                  <span>{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Stock Alerts</h3>
              <p>Items below minimum threshold</p>
            </div>
            <Link to="/consumables" className="btn btn-ghost">
              View all
            </Link>
          </div>
          <div className="panel-body">
            <div className="alert-list">
              {stockAlerts.map((a) => (
                <div key={a.id} className={`alert-item ${a.level}`}>
                  <AlertTriangle size={16} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '0.9rem' }}>{a.item}</strong>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: 2 }}>
                      Stock {a.stock} · Min {a.min} ·{' '}
                      <span style={{ textTransform: 'capitalize' }}>{a.level}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: '1rem' }}>
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Department Uniform Allocation</h3>
              <p>Issued vs returned by department</p>
            </div>
          </div>
          <div className="panel-body">
            <div className="dept-bars">
              {departmentStock.map((d) => (
                <div className="dept-row" key={d.name}>
                  <span>{d.name}</span>
                  <div className="dept-track">
                    <div
                      className="dept-fill"
                      style={{ width: `${(d.issued / maxDept) * 100}%` }}
                    />
                  </div>
                  <strong>{d.issued}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Recent Activity</h3>
              <p>Stock, RFID, and uniform events</p>
            </div>
          </div>
          <div className="panel-body">
            <div className="activity-list">
              {recentActivity.map((a) => (
                <div className="activity-item" key={a.id}>
                  <div className={`activity-dot ${a.type}`} />
                  <div>
                    <p>{a.text}</p>
                    <small>{a.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
