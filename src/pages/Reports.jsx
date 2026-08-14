import { useState } from 'react';
import {
  stats,
  consumptionTrend,
  departmentStock,
  stockAlerts,
  uniforms,
  consumables,
} from '../data/mockData';
import { Download } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const reports = [
  'Inventory dashboard',
  'Stock reports',
  'Consumption reports',
  'Uniform allocation',
  'RFID movement',
  'Employee-wise',
  'Low-stock',
  'Audit / history',
];

export default function Reports() {
  const toast = useToast();
  const [active, setActive] = useState('Inventory dashboard');
  const maxTrend = Math.max(...consumptionTrend.map((d) => d.value));
  const issued = uniforms.filter((u) => u.status === 'issued');
  const low = consumables.filter((c) => c.status !== 'ok');

  return (
    <>
      <div className="toolbar">
        <div className="tabs" style={{ marginBottom: 0 }}>
          {reports.slice(0, 4).map((r) => (
            <button
              key={r}
              className={`tab ${active === r ? 'active' : ''}`}
              onClick={() => setActive(r)}
            >
              {r}
            </button>
          ))}
        </div>
        <button
          className="btn btn-secondary"
          onClick={() => toast(`Export queued: ${active}`)}
        >
          <Download size={16} /> Export
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {reports.slice(4).map((r) => (
          <button
            key={r}
            className={`btn ${active === r ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: '0.45rem 0.8rem' }}
            onClick={() => setActive(r)}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Inventory</div>
          <div className="stat-value">{stats.totalItems}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Available</div>
          <div className="stat-value">{stats.availableStock}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">RFID Tagged</div>
          <div className="stat-value">{stats.rfidTagged}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Employees Mapped</div>
          <div className="stat-value">{stats.employeesMapped}</div>
        </div>
      </div>

      {(active === 'Inventory dashboard' || active === 'Consumption reports') && (
        <div className="grid-2">
          <div className="panel">
            <div className="panel-header">
              <div>
                <h3>Consumption Trend</h3>
                <p>Units consumed per day</p>
              </div>
            </div>
            <div className="panel-body">
              <div className="chart-bars">
                {consumptionTrend.map((d) => (
                  <div className="chart-bar-col" key={d.day}>
                    <div
                      className="chart-bar"
                      style={{ height: `${(d.value / maxTrend) * 100}%` }}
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
                <h3>Department Allocation</h3>
                <p>Uniforms issued by department</p>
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
                        style={{
                          width: `${(d.issued / Math.max(...departmentStock.map((x) => x.issued))) * 100}%`,
                        }}
                      />
                    </div>
                    <strong>{d.issued}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {(active === 'Uniform allocation' || active === 'Employee-wise') && (
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Uniforms Currently With Employees</h3>
              <p>{issued.length} active allocations</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Uniform</th>
                  <th>RFID</th>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Day-In</th>
                </tr>
              </thead>
              <tbody>
                {issued.map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td className="mono">{u.rfid}</td>
                    <td>{u.employee}</td>
                    <td>{u.department}</td>
                    <td>{u.dayIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(active === 'Low-stock' || active === 'Stock reports') && (
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Low-Stock Report</h3>
              <p>{low.length} items need attention</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Stock</th>
                  <th>Minimum</th>
                  <th>Country</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stockAlerts.map((a) => (
                  <tr key={a.id}>
                    <td>{a.item}</td>
                    <td>{a.stock}</td>
                    <td>{a.min}</td>
                    <td>—</td>
                    <td>
                      <span className={`badge badge-${a.level === 'critical' ? 'critical' : 'low'}`}>
                        {a.level}
                      </span>
                    </td>
                  </tr>
                ))}
                {low
                  .filter((c) => !stockAlerts.some((a) => a.item === c.name))
                  .map((c) => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      <td>{c.stock}</td>
                      <td>{c.minStock}</td>
                      <td>{c.country}</td>
                      <td>
                        <span className={`badge badge-${c.status}`}>{c.status}</span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(active === 'RFID movement' || active === 'Audit / history') && (
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>{active}</h3>
              <p>Prototype preview — full audit trail in production build</p>
            </div>
          </div>
          <div className="panel-body" style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>
            <p>
              Production reports will include RFID movement history, stock-in/out audit logs,
              employee-wise allocation history, and department-wise inventory snapshots — exportable
              to CSV/PDF.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
