import React, { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import API from '../../utils/api';
import Spinner from '../../components/ui/Spinner';
import { TypeBadge } from '../../components/ui/Badge';

const BASE_URL = 'http://localhost:5000';
const EMPTY = { name: '', type: 'Car', brand: '', pricePerDay: '', description: '', features: { fuelType: 'Petrol', transmission: 'Manual', seatingCapacity: 4, mileage: '', airConditioning: false, gps: false, insurance: false } };

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [images, setImages] = useState([]);
  const [saving, setSaving] = useState(false);

  const fetchVehicles = () => API.get('/vehicles').then((r) => { setVehicles(r.data); setLoading(false); });

  useEffect(() => { fetchVehicles(); }, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setImages([]); setModal(true); };
  const openEdit = (v) => { setEditing(v); setForm({ ...v, pricePerDay: v.pricePerDay.toString() }); setImages([]); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      const { features, ...rest } = form;
      Object.entries(rest).forEach(([k, v]) => v !== undefined && fd.append(k, v));
      fd.append('features', JSON.stringify(features));
      if (editing) fd.append('existingImages', JSON.stringify(editing.images || []));
      images.forEach((img) => fd.append('images', img));

      if (editing) {
        const res = await API.put(`/vehicles/${editing._id}`, fd);
        setVehicles((p) => p.map((v) => v._id === editing._id ? res.data : v));
        toast.success('Vehicle updated');
      } else {
        const res = await API.post('/vehicles', fd);
        setVehicles((p) => [res.data, ...p]);
        toast.success('Vehicle added');
      }
      setModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this vehicle?')) return;
    await API.delete(`/vehicles/${id}`);
    setVehicles((p) => p.filter((v) => v._id !== id));
    toast.success('Deleted');
  };

  const setFeat = (key, val) => setForm((f) => ({ ...f, features: { ...f.features, [key]: val } }));

  if (loading) return <Spinner size="lg" className="py-20" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Vehicles ({vehicles.length})</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 py-2">
          <FiPlus /> Add Vehicle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {vehicles.map((v) => {
          const img = v.mainImage || v.images?.[0];
          return (
            <div key={v._id} className="card overflow-hidden">
              <div className="h-44 relative overflow-hidden bg-dark-900">
                <img
                  src={img ? `${BASE_URL}${img}` : `https://placehold.co/400x200/1e293b/f97316?text=${v.type}`}
                  className="w-full h-full object-cover" alt={v.name}
                  onError={(e) => { e.target.src = `https://placehold.co/400x200/1e293b/f97316?text=${v.type}`; }}
                />
                <div className="absolute top-2 left-2"><TypeBadge type={v.type} /></div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold">{v.name}</h3>
                <p className="text-dark-400 text-sm">{v.brand}</p>
                <p className="text-primary-400 font-bold mt-1">₹{v.pricePerDay.toLocaleString()}/day</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => openEdit(v)} className="flex-1 flex items-center justify-center gap-1 bg-dark-700 hover:bg-dark-600 text-white text-sm py-2 rounded-lg transition-colors">
                    <FiEdit2 size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(v._id)} className="flex-1 flex items-center justify-center gap-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm py-2 rounded-lg transition-colors">
                    <FiTrash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="card w-full max-w-2xl my-4">
            <div className="flex items-center justify-between p-6 border-b border-dark-700">
              <h2 className="text-lg font-bold text-white">{editing ? 'Edit Vehicle' : 'Add Vehicle'}</h2>
              <button onClick={() => setModal(false)} className="text-dark-400 hover:text-white"><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-dark-300 text-sm block mb-1">Vehicle Name *</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="e.g. Toyota Camry" />
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field">
                    <option>Car</option><option>Bike</option>
                  </select>
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Brand *</label>
                  <input required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-field" placeholder="e.g. Toyota" />
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Price/Day (₹) *</label>
                  <input required type="number" value={form.pricePerDay} onChange={(e) => setForm({ ...form, pricePerDay: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Fuel Type</label>
                  <select value={form.features.fuelType} onChange={(e) => setFeat('fuelType', e.target.value)} className="input-field">
                    {['Petrol', 'Diesel', 'Electric', 'CNG'].map((f) => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Transmission</label>
                  <select value={form.features.transmission} onChange={(e) => setFeat('transmission', e.target.value)} className="input-field">
                    <option>Manual</option><option>Automatic</option>
                  </select>
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Seating Capacity</label>
                  <input type="number" value={form.features.seatingCapacity} onChange={(e) => setFeat('seatingCapacity', Number(e.target.value))} className="input-field" min={1} max={9} />
                </div>
                <div>
                  <label className="text-dark-300 text-sm block mb-1">Mileage</label>
                  <input value={form.features.mileage} onChange={(e) => setFeat('mileage', e.target.value)} className="input-field" placeholder="e.g. 15 km/l" />
                </div>
                <div className="col-span-2">
                  <label className="text-dark-300 text-sm block mb-1">Description</label>
                  <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field resize-none" />
                </div>
              </div>

              {/* Feature checkboxes */}
              <div className="flex gap-4 flex-wrap">
                {[['airConditioning', 'AC'], ['gps', 'GPS'], ['insurance', 'Insurance']].map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.features[key]} onChange={(e) => setFeat(key, e.target.checked)} className="w-4 h-4 accent-orange-500" />
                    <span className="text-dark-300 text-sm">{label}</span>
                  </label>
                ))}
              </div>

              {/* Images */}
              <div>
                <label className="text-dark-300 text-sm block mb-1">Upload Images</label>
                <input type="file" multiple accept="image/*" onChange={(e) => setImages(Array.from(e.target.files))}
                  className="block w-full text-dark-400 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary-500/20 file:text-primary-400 hover:file:bg-primary-500/30" />
                {images.length > 0 && <p className="text-dark-500 text-xs mt-1">{images.length} file(s) selected</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-50">
                  {saving ? 'Saving...' : editing ? 'Update' : 'Add Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
