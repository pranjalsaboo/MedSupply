import { useState } from 'react';
import { Printer, Radio, Wifi, Plus } from 'lucide-react';
import { rfidDevices, scanEvents } from '../data/mockData';
import { Badge, Modal, FlowStrip } from '../components/ui';
import { useToast } from '../context/ToastContext';

export default function RFID() {
  const toast = useToast();
  const [devices] = useState(rfidDevices);
  const [events] = useState(scanEvents);
  const [printOpen, setPrintOpen] = useState(false);
  const [labelItem, setLabelItem] = useState('Surgical Gloves (M)');

  const printLabel = () => {
    setPrintOpen(false);
    toast(`RFID label queued on Label Printer · ${labelItem}`);
  };

  return (
    <>
      <FlowStrip steps={['Register Tag', 'Map to Item', 'Reader Detects', 'Record Event', 'Print Label']} />

      <div className="toolbar">
        <button className="btn btn-primary" onClick={() => setPrintOpen(true)}>
          <Printer size={16} /> Print RFID Label
        </button>
        <button className="btn btn-secondary" onClick={() => toast('New device registration — coming in build phase')}>
          <Plus size={16} /> Register Device
        </button>
      </div>

      <div className="device-grid">
        {devices.map((d) => (
          <div className="device-card" key={d.id}>
            <div className="device-top">
              <div className="device-icon">
                {d.type === 'Printer' ? <Printer /> : d.type === 'Handheld' ? <Wifi /> : <Radio />}
              </div>
              <Badge status={d.status} />
            </div>
            <h4>{d.name}</h4>
            <div className="loc">{d.location}</div>
            <div className="device-meta">
              <div>
                <span>Type</span>
                <strong>{d.type}</strong>
              </div>
              <div>
                <span>Scans today</span>
                <strong>{d.scansToday}</strong>
              </div>
              <div>
                <span>Last scan</span>
                <strong>{d.lastScan}</strong>
              </div>
              <div>
                <span>Device ID</span>
                <strong className="mono">{d.id}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="panel" style={{ marginTop: '1.15rem' }}>
        <div className="panel-header">
          <div>
            <h3>RFID Scan Events</h3>
            <p>Live movement log from readers</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Tag</th>
                <th>Item</th>
                <th>Event</th>
                <th>Location</th>
                <th>User</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id}>
                  <td>{e.time}</td>
                  <td className="mono">{e.tag}</td>
                  <td>{e.item}</td>
                  <td>
                    <span className="badge badge-info">{e.event}</span>
                  </td>
                  <td>{e.location}</td>
                  <td>{e.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {printOpen && (
        <Modal
          title="Printer Connectivity"
          onClose={() => setPrintOpen(false)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setPrintOpen(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={printLabel}>
                <Printer size={16} /> Generate & Print
              </button>
            </>
          }
        >
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
            Generate RFID / barcode label and send to the store printer.
          </p>
          <div className="form-group">
            <label>Item for label</label>
            <input value={labelItem} onChange={(e) => setLabelItem(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Printer</label>
            <select defaultValue="DEV-05">
              <option value="DEV-05">RFID Label Printer — Central Store</option>
            </select>
          </div>
        </Modal>
      )}
    </>
  );
}
