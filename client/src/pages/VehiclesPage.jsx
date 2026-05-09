import React, { useEffect, useState } from 'react';
import { FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import API from '../utils/api';
import VehicleCard from '../components/vehicles/VehicleCard';
import Spinner from '../components/ui/Spinner';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (typeFilter !== 'All') params.append('type', typeFilter);
      if (search) params.append('search', search);
      if (maxPrice) params.append('maxPrice', maxPrice);
      const res = await API.get(`/vehicles?${params}`);
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVehicles(); }, [typeFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchVehicles();
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Page Header */}
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title mb-2">Browse Vehicles</h1>
          <p className="text-dark-400">Find the perfect car or bike for your journey</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="card p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
              <input
                type="text"
                placeholder="Search vehicles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <button type="submit" className="btn-primary px-4">Search</button>
          </form>

          {/* Type Filter */}
          <div className="flex gap-2">
            {['All', 'Car', 'Bike'].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  typeFilter === t
                    ? 'bg-primary-500 text-white'
                    : 'bg-dark-800 border border-dark-700 text-dark-300 hover:border-dark-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Max Price */}
          <div className="flex items-center gap-2">
            <FiFilter className="text-dark-400" />
            <input
              type="number"
              placeholder="Max price/day"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="input-field w-40 py-2"
            />
          </div>
        </div>

        {/* Count */}
        <p className="text-dark-400 text-sm mb-5">
          {loading ? 'Loading...' : `${vehicles.length} vehicle${vehicles.length !== 1 ? 's' : ''} found`}
        </p>

        {/* Grid */}
        {loading ? (
          <Spinner size="lg" className="py-24" />
        ) : vehicles.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">🚗</p>
            <p className="text-dark-400 text-lg">No vehicles found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((v) => <VehicleCard key={v._id} vehicle={v} />)}
          </div>
        )}
      </div>
    </div>
  );
}
