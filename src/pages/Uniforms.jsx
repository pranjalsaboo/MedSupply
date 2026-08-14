import { useMemo, useState } from 'react';
import { Plus, Search, Send, Undo2 } from 'lucide-react';
import { uniforms as seed, users } from '../data/mockData';
import { Badge, Modal, FlowStrip } from '../components/ui';
import { useToast } from '../context/ToastContext';

export default function Uniforms() {
  const toast = useToast();
  const [items, setItems] = useState(seed);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [employeeId, setEmployeeId] = useState('');

  const staff = users.filter((u) => ['Nurse', 'Employee'].includes(u.role) && u.status === 'active');

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.rfid.toLowerCase().includes(q) ||
        (item.employee || '').toLowerCase().includes(q);
      const matchT = tab === 'all' || item.status === tab;
      return matchQ && matchT;
    });
  }, [items, query, tab]);

  const openDispatch = (item) => {
    setSelected(item);
    setEmployeeId(staff[0]?.id || '');
    setModal('dispatch');
  };

  const confirmDispatch = () => {
    const emp = staff.find((u) => u.id === employeeId);
    if (!emp) return;
    const now = new Date();
    const stamp = `${now.toISOString().slice(0, 10)} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setItems(
      items.map((it) =>
        it.id === selected.id
          ? {
              ...it,
              status: 'issued',
              employee: emp.name,
              department: emp.department,
              dayIn: stamp,
              dayOut: null,
            }
          : it
      )
    );
    setModal(null);
    toast(`Dispatched to ${emp.name} · Day-in recorded`);
  };

  const returnUniform = (item) => {
    const now = new Date();
    const stamp = `${now.toISOString().slice(0, 10)} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setItems(
      items.map((it) =>
        it.id === item.id
          ? {
              ...it,
              status: 'available',
              employee: null,
              department: null,
              dayOut: stamp,
              dayIn: null,
            }
          : it
      )
    );
    toast(`${item.name} returned · Day-out recorded`);
  };

  const sendLaundry = (item) => {
    setItems(items.map((it) => (it.id === item.id ? { ...it, status: 'in-laundry' } : it)));
    toast(`${item.name} sent to laundry`);
  };

  const addUniform = () => {
    const id = `UNI-${100 + items.length + 1}`;
    setItems([
      {
        id,
        name: 'Scrub Set — Teal',
        size: 'M',
        type: 'Scrubs',
        rfid: `RFID-U${1000 + items.length + 1}`,
        status: 'available',
        employee: null,
        department: null,
        dayIn: null,
        dayOut: null,
      },
      ...items,
    ]);
    toast('Uniform added with RFID tag');
  };

  return (
    <>
      <FlowStrip
        steps={[
          'Uniform Stock',
          'RFID Tag',
          'Assign Employee',
          'Dispatch',
          'Day-in / Day-out',
          'Return',
        ]}
      />

      <div className="tabs">
        {[
          ['all', 'All'],
          ['available', 'Available'],
          ['issued', 'Issued'],
          ['in-laundry', 'In Laundry'],
        ].map(([key, label]) => (
          <button
            key={key}
            className={`tab ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input
            placeholder="Search uniform, RFID, or employee…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={addUniform}>
          <Plus size={16} /> Add Uniform + RFID
        </button>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Uniform Listing with RFID</h3>
            <p>Employee allocation · Dispatch · Return tracking</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Uniform</th>
                <th>Size</th>
                <th>RFID</th>
                <th>Assigned To</th>
                <th>Day-In / Day-Out</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="mono">{item.id}</td>
                  <td>
                    <strong>{item.name}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{item.type}</div>
                  </td>
                  <td>{item.size}</td>
                  <td className="mono">{item.rfid}</td>
                  <td>
                    {item.employee ? (
                      <>
                        <strong>{item.employee}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                          {item.department}
                        </div>
                      </>
                    ) : (
                      <span style={{ color: 'var(--ink-muted)' }}>—</span>
                    )}
                  </td>
                  <td style={{ fontSize: '0.8rem' }}>
                    {item.dayIn && <div>In: {item.dayIn}</div>}
                    {item.dayOut && <div>Out: {item.dayOut}</div>}
                    {!item.dayIn && !item.dayOut && (
                      <span style={{ color: 'var(--ink-muted)' }}>—</span>
                    )}
                  </td>
                  <td>
                    <Badge status={item.status} />
                  </td>
                  <td>
                    <div className="actions-cell">
                      {item.status === 'available' && (
                        <button className="btn btn-primary" style={{ padding: '0.4rem 0.7rem' }} onClick={() => openDispatch(item)}>
                          <Send size={14} /> Dispatch
                        </button>
                      )}
                      {item.status === 'issued' && (
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.7rem' }} onClick={() => returnUniform(item)}>
                          <Undo2 size={14} /> Return
                        </button>
                      )}
                      {item.status === 'available' && (
                        <button className="btn btn-ghost" style={{ padding: '0.4rem 0.55rem' }} onClick={() => sendLaundry(item)}>
                          Laundry
                        </button>
                      )}
                      {item.status === 'in-laundry' && (
                        <button
                          className="btn btn-secondary"
                          style={{ padding: '0.4rem 0.7rem' }}
                          onClick={() => {
                            setItems(items.map((it) => (it.id === item.id ? { ...it, status: 'available' } : it)));
                            toast('Back from laundry · Available');
                          }}
                        >
                          Mark Available
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal === 'dispatch' && selected && (
        <Modal
          title="Dispatch Uniform"
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={confirmDispatch}>
                Confirm Dispatch
              </button>
            </>
          }
        >
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
            Assign <strong>{selected.name}</strong> ({selected.rfid}) to an employee/nurse and
            record day-in.
          </p>
          <div className="form-group">
            <label>Employee / Nurse</label>
            <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
              {staff.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} — {u.role} · {u.department}
                </option>
              ))}
            </select>
          </div>
        </Modal>
      )}
    </>
  );
}
