import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FiCalendar, FiCheck, FiX, FiStar, FiMapPin, FiZap, FiUsers, FiShield, FiNavigation } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, differenceInCalendarDays } from 'date-fns';
import toast from 'react-hot-toast';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/ui/Spinner';
import { TypeBadge } from '../components/ui/Badge';

const BASE_URL = 'http://localhost:5000';

export default function VehicleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [pickupLocation, setPickupLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [booking, setBooking] = useState(false);
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vRes, fRes] = await Promise.all([
          API.get(`/vehicles/${id}`),
          API.get(`/feedback/vehicle/${id}`),
        ]);
        setVehicle(vRes.data);
        setFeedback(fRes.data);
      } catch {
        toast.error('Vehicle not found');
        navigate('/vehicles');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const totalDays = startDate && endDate ? differenceInCalendarDays(endDate, startDate) : 0;
  const totalAmount = totalDays * (vehicle?.pricePerDay || 0);

  const handleBook = async () => {
    if (!user) { navigate('/login'); return; }
    if (!startDate || !endDate) { toast.error('Please select dates'); return; }
    if (totalDays < 1) { toast.error('End date must be after start date'); return; }
    setBooking(true);
    try {
      await API.post('/bookings', {
        vehicle: id, startDate, endDate, pickupLocation, notes,
      });
      toast.success('Booking submitted! Awaiting admin approval.');
      navigate('/dashboard/bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <Spinner size="lg" className="min-h-screen" />;
  if (!vehicle) return null;

  const images = vehicle.images?.length > 0
    ? vehicle.images.map((img) => `${BASE_URL}${img}`)
    : [`https://placehold.co/800x500/1e293b/f97316?text=${vehicle.type}`];

  const featureItems = [
    { icon: FiZap, label: 'Fuel Type', value: vehicle.features?.fuelType },
    { icon: FiUsers, label: 'Transmission', value: vehicle.features?.transmission },
    { icon: FiUsers, label: 'Seats', value: `${vehicle.features?.seatingCapacity} Persons` },
    { icon: FiMapPin, label: 'Mileage', value: vehicle.features?.mileage },
    { icon: FiShield, label: 'Air Conditioning', value: vehicle.features?.airConditioning ? 'Available' : 'Not Available' },
    { icon: FiNavigation, label: 'GPS', value: vehicle.features?.gps ? 'Available' : 'Not Available' },
    { icon: FiShield, label: 'Insurance', value: vehicle.features?.insurance ? 'Included' : 'Not Included' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="card overflow-hidden">
              <Swiper
                modules={[Navigation, Thumbs]}
                navigation
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                className="h-80 md:h-96"
              >
                {images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <img src={img} alt={`${vehicle.name} ${i + 1}`} className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = `https://placehold.co/800x500/1e293b/f97316?text=${vehicle.type}`; }} />
                  </SwiperSlide>
                ))}
              </Swiper>
              {images.length > 1 && (
                <Swiper
                  onSwiper={setThumbsSwiper}
                  modules={[FreeMode, Thumbs]}
                  spaceBetween={8}
                  slidesPerView={4}
                  freeMode
                  watchSlidesProgress
                  className="h-20 p-2 bg-dark-900"
                >
                  {images.map((img, i) => (
                    <SwiperSlide key={i}>
                      <img src={img} alt="" className="w-full h-full object-cover rounded-lg cursor-pointer opacity-60 hover:opacity-100 transition-opacity" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>

            {/* Vehicle Info */}
            <div className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <TypeBadge type={vehicle.type} />
                  </div>
                  <h1 className="text-3xl font-bold text-white">{vehicle.name}</h1>
                  <p className="text-dark-400 mt-1">{vehicle.brand}</p>
                </div>
                <div className="text-right">
                  <p className="text-primary-400 text-3xl font-bold">₹{vehicle.pricePerDay.toLocaleString()}</p>
                  <p className="text-dark-500 text-sm">per day</p>
                </div>
              </div>
              <p className="text-dark-300 leading-relaxed">{vehicle.description}</p>
            </div>

            {/* Features */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-white mb-5">Vehicle Specifications</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {featureItems.map((f, i) => f.value && (
                  <div key={i} className="bg-dark-900 rounded-xl p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-dark-400 text-xs uppercase tracking-wider">
                      <f.icon size={14} className="text-primary-500" /> {f.label}
                    </div>
                    <p className="text-white font-medium">{f.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Feedback */}
            {feedback.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold text-white mb-5">Customer Reviews</h2>
                <div className="space-y-4">
                  {feedback.map((fb) => (
                    <div key={fb._id} className="bg-dark-900 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-orange-400 rounded-full flex items-center justify-center text-sm font-bold">
                            {fb.user?.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-white font-medium">{fb.user?.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <FiStar key={i} className={i < fb.rating ? 'text-yellow-400 fill-yellow-400' : 'text-dark-600'} size={14} />
                          ))}
                        </div>
                      </div>
                      <p className="text-dark-400 text-sm">{fb.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Booking Panel */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <FiCalendar className="text-primary-500" /> Book This Vehicle
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-dark-400 text-sm mb-1">Pickup Date</label>
                  <DatePicker
                    selected={startDate}
                    onChange={(d) => { setStartDate(d); if (endDate && d >= endDate) setEndDate(null); }}
                    minDate={new Date()}
                    placeholderText="Select start date"
                    className="input-field w-full"
                    dateFormat="MMM dd, yyyy"
                  />
                </div>

                <div>
                  <label className="block text-dark-400 text-sm mb-1">Return Date</label>
                  <DatePicker
                    selected={endDate}
                    onChange={setEndDate}
                    minDate={startDate ? new Date(startDate.getTime() + 86400000) : new Date()}
                    placeholderText="Select end date"
                    className="input-field w-full"
                    dateFormat="MMM dd, yyyy"
                  />
                </div>

                <div>
                  <label className="block text-dark-400 text-sm mb-1">Pickup Location</label>
                  <input
                    type="text"
                    placeholder="Enter pickup address"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-dark-400 text-sm mb-1">Notes (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Any special requirements..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="input-field resize-none"
                  />
                </div>

                {/* Price Summary */}
                {totalDays > 0 && (
                  <div className="bg-dark-900 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">₹{vehicle.pricePerDay.toLocaleString()} × {totalDays} days</span>
                      <span className="text-white">₹{(vehicle.pricePerDay * totalDays).toLocaleString()}</span>
                    </div>
                    <hr className="border-dark-700" />
                    <div className="flex justify-between font-bold">
                      <span className="text-dark-200">Total</span>
                      <span className="text-primary-400">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBook}
                  disabled={booking}
                  className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {booking ? 'Processing...' : user ? 'Book Now' : 'Login to Book'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
