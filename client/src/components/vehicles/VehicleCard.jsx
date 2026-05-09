import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiStar, FiZap } from 'react-icons/fi';
import { TypeBadge } from '../ui/Badge';

const BASE_URL = 'http://localhost:5000';

export default function VehicleCard({ vehicle }) {
  const imgSrc = vehicle.mainImage
    ? `${BASE_URL}${vehicle.mainImage}`
    : vehicle.images?.[0]
    ? `${BASE_URL}${vehicle.images[0]}`
    : `https://placehold.co/400x250/1e293b/f97316?text=${vehicle.type}`;

  return (
    <div className="card-hover group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imgSrc}
          alt={vehicle.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = `https://placehold.co/400x250/1e293b/f97316?text=${vehicle.type}`; }}
        />
        <div className="absolute top-3 left-3">
          <TypeBadge type={vehicle.type} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-white font-semibold text-lg leading-tight">{vehicle.name}</h3>
            <p className="text-dark-400 text-sm">{vehicle.brand}</p>
          </div>
          <div className="text-right">
            <p className="text-primary-400 font-bold text-lg">₹{vehicle.pricePerDay.toLocaleString()}</p>
            <p className="text-dark-500 text-xs">/day</p>
          </div>
        </div>

        {/* Quick features */}
        <div className="flex flex-wrap gap-2 mt-3 mb-4">
          {vehicle.features?.fuelType && (
            <span className="flex items-center gap-1 text-xs text-dark-400 bg-dark-700 rounded-lg px-2 py-1">
              <FiZap size={10} className="text-primary-500" /> {vehicle.features.fuelType}
            </span>
          )}
          {vehicle.features?.transmission && (
            <span className="flex items-center gap-1 text-xs text-dark-400 bg-dark-700 rounded-lg px-2 py-1">
              {vehicle.features.transmission}
            </span>
          )}
          {vehicle.features?.seatingCapacity && (
            <span className="flex items-center gap-1 text-xs text-dark-400 bg-dark-700 rounded-lg px-2 py-1">
              {vehicle.features.seatingCapacity} Seats
            </span>
          )}
        </div>

        <Link to={`/vehicles/${vehicle._id}`} className="btn-primary w-full text-center text-sm py-2.5 block">
          View Details
        </Link>
      </div>
    </div>
  );
}
