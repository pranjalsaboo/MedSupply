import { useMemo, useState } from 'react';
import { Plus, Search, Tag, Pencil, Trash2, Bell } from 'lucide-react';
import { consumables as seed } from '../data/mockData';
import { Badge, Modal, FlowStrip } from '../components/ui';
import { useToast } from '../context/ToastContext';

const emptyForm = {
  name: '',
  category: 'Consumables',
  sku: '',
  stock: '',
  minStock: '',
  country: '',
  unit: 'boxes',
  assignRfid: true,
};

export default function Consumables() {
  const toast = useToast();
  const [items, setItems] = useState(seed);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      const matchS = statusFilter === 'all' || item.status === statusFilter;
      return matchQ && matchS;
    });
  }, [items, query, statusFilter]);

  const openAdd = () => {
    setForm(emptyForm);
    setModal('add');
  };

  const openEdit = (item) => {
    setForm({
      ...item,
      stock: String(item.stock),
      minStock: String(item.minStock),
      assignRfid: Boolean(item.rfid),
    });
    setModal('edit');
  };

  const saveItem = () => {
    if (!form.name || !form.sku) {
      toast('Name and SKU are required');
      return;
    }
    const stock = Number(form.stock) || 0;
    const minStock = Number(form.minStock) || 0;
    let status = 'ok';
    if (stock <= minStock * 0.3) status = 'critical';
    else if (stock <= minStock) status = 'low';

    if (modal === 'add') {
      const id = `CON-${String(items.length + 1).padStart(3, '0')}`;
      setItems([
        {
          id,
          name: form.name,
          category: form.category,
          sku: form.sku,
          stock,
          minStock,
          country: form.country || '—',
          rfid: form.assignRfid ? `RFID-${88000 + items.length}` : null,
          unit: form.unit,
          status,
        },
        ...items,
      ]);
      toast('Consumable added' + (form.assignRfid ? ' with RFID tag' : ''));
    } else {
      setItems(
        items.map((it) =>
          it.id === form.id
            ? {
                ...it,
                name: form.name,
                category: form.category,
                sku: form.sku,
                stock,
                minStock,
                country: form.country,
                unit: form.unit,
                status,
                rfid: form.assignRfid ? it.rfid || `RFID-${88000 + items.length}` : null,
              }
            : it
        )
      );
      toast('Consumable updated');
    }
    setModal(null);
  };

  const stockAdjust = (item, dir) => {
    setItems(
      items.map((it) => {
        if (it.id !== item.id) return it;
        const stock = Math.max(0, it.stock + (dir === 'in' ? 10 : -5));
        let status = 'ok';
        if (stock <= it.minStock * 0.3) status = 'critical';
        else if (stock <= it.minStock) status = 'low';
        return { ...it, stock, status };
      })
    );
    toast(dir === 'in' ? `Stock-in recorded for ${item.name}` : `Stock-out recorded for ${item.name}`);
  };

  const removeItem = (item) => {
    setItems(items.filter((it) => it.id !== item.id));
    toast(`${item.name} removed`);
  };

  return (
    <>
      <FlowStrip
        steps={['Add Consumable', 'Assign RFID', 'Maintain Stock', 'Track Movement', 'Stock Alerts']}
      />

      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input
            placeholder="Search name, SKU, or ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All status</option>
          <option value="ok">OK</option>
          <option value="low">Low</option>
          <option value="critical">Critical</option>
        </select>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Consumable
        </button>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Consumable Master</h3>
            <p>{filtered.length} items · Web App & Mobile App</p>
          </div>
          <span className="badge badge-info">
            <Bell size={12} /> {items.filter((i) => i.status !== 'ok').length} alerts
          </span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Country</th>
                <th>Stock</th>
                <th>RFID</th>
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
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{item.sku}</div>
                  </td>
                  <td>{item.category}</td>
                  <td>{item.country}</td>
                  <td>
                    <strong>{item.stock}</strong>{' '}
                    <span style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>
                      {item.unit}
                    </span>
                    <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      Min {item.minStock}
                    </div>
                  </td>
                  <td>
                    {item.rfid ? (
                      <span className="mono">{item.rfid}</span>
                    ) : (
                      <span className="empty-rfid">Not tagged</span>
                    )}
                  </td>
                  <td>
                    <Badge status={item.status} />
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button className="icon-btn" title="Stock in" onClick={() => stockAdjust(item, 'in')}>
                        +
                      </button>
                      <button className="icon-btn" title="Stock out" onClick={() => stockAdjust(item, 'out')}>
                        −
                      </button>
                      <button className="icon-btn" title="Edit" onClick={() => openEdit(item)}>
                        <Pencil />
                      </button>
                      <button className="icon-btn" title="Delete" onClick={() => removeItem(item)}>
                        <Trash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal
          title={modal === 'add' ? 'Add Consumable' : 'Edit Consumable'}
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={saveItem}>
                {modal === 'add' ? 'Save & Tag' : 'Update'}
              </button>
            </>
          }
        >
          <div className="form-group">
            <label>Consumable name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Surgical Gloves (M)"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>SKU</label>
              <input
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                placeholder="SG-M-100"
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option>Consumables</option>
                <option>Medical Supplies</option>
                <option>Spare Parts</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Stock quantity</label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Min stock alert</label>
              <input
                type="number"
                value={form.minStock}
                onChange={(e) => setForm({ ...form, minStock: e.target.value })}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Country of origin</label>
              <input
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="India"
              />
            </div>
            <div className="form-group">
              <label>Unit</label>
              <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                <option>boxes</option>
                <option>packs</option>
                <option>units</option>
              </select>
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
            <input
              type="checkbox"
              checked={form.assignRfid}
              onChange={(e) => setForm({ ...form, assignRfid: e.target.checked })}
            />
            <Tag size={14} /> Assign RFID tag on save
          </label>
        </Modal>
      )}
    </>
  );
}
