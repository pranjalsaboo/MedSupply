import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { users as seed, rolePermissions } from '../data/mockData';
import { Badge, Modal } from '../components/ui';
import { useToast } from '../context/ToastContext';

const empty = {
  name: '',
  role: 'Nurse',
  department: '',
  email: '',
};

export default function Users() {
  const toast = useToast();
  const [users, setUsers] = useState(seed);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);

  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q)
    );
  });

  const save = () => {
    if (!form.name || !form.email) {
      toast('Name and email required');
      return;
    }
    setUsers([
      {
        id: `USR-${String(users.length + 1).padStart(2, '0')}`,
        ...form,
        uniforms: 0,
        status: 'active',
      },
      ...users,
    ]);
    setOpen(false);
    setForm(empty);
    toast(`${form.role} account created`);
  };

  return (
    <>
      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input
            placeholder="Search users, roles, departments…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>
          <Plus size={16} /> Add Employee / Nurse
        </button>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>User Directory</h3>
              <p>Role-based authentication & uniform mapping</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Uniforms</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{u.email}</div>
                    </td>
                    <td>{u.role}</td>
                    <td>{u.department}</td>
                    <td>{u.uniforms}</td>
                    <td>
                      <Badge status={u.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Permission Matrix</h3>
              <p>What each role can do</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="perm-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Inventory</th>
                  <th>Dispatch</th>
                  <th>Mapping</th>
                  <th>Reports</th>
                </tr>
              </thead>
              <tbody>
                {rolePermissions.map((r) => (
                  <tr key={r.role}>
                    <td>{r.role}</td>
                    <td>{r.inventory}</td>
                    <td>{r.dispatch}</td>
                    <td>{r.mapping}</td>
                    <td>{r.reports}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="panel-body" style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
            Hierarchy: Admin → Inventory Manager → Store Manager → Employee / Nurse
          </div>
        </div>
      </div>

      {open && (
        <Modal
          title="Create User"
          onClose={() => setOpen(false)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={save}>
                Create Account
              </button>
            </>
          }
        >
          <div className="form-group">
            <label>Full name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option>Admin</option>
                <option>Inventory Manager</option>
                <option>Store Manager</option>
                <option>Employee</option>
                <option>Nurse</option>
              </select>
            </div>
            <div className="form-group">
              <label>Department</label>
              <input
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="ICU"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </Modal>
      )}
    </>
  );
}
