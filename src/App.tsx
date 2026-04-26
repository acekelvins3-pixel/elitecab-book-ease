import React, { useState } from 'react';
import { 
  Bus as BusIcon, 
  MapPin, 
  Calendar, 
  Users, 
  Wifi, 
  Wind, 
  Battery, 
  Coffee, 
  Search, 
  ChevronRight, 
  ArrowRightLeft,
  X,
  CreditCard,
  Phone,
  CheckCircle2,
  Instagram,
  Twitter,
  Facebook,
  ShieldCheck,
  UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookingStore } from './store/useBookingStore';
import { BUSES, TOWNS } from './data/mockData';
import { toast, Toaster } from 'sonner';

// --- Components ---

const Navbar = () => {
  const { isAgentMode, toggleAgentMode } = useBookingStore();
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-amber-600 p-2 rounded-lg">
          <BusIcon className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          EliteCab<span className="text-amber-600">254</span>
        </h1>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
        <a href="#" className="hover:text-amber-600 transition-colors">Routes</a>
        <a href="#" className="hover:text-amber-600 transition-colors">My Bookings</a>
        <div className="flex items-center gap-4 border-l pl-8">
          <a href="https://instagram.com/elitecab254" target="_blank" rel="noreferrer" className="hover:text-amber-600 transition-colors">
            <Instagram size={20} />
          </a>
          <a href="https://twitter.com/elitecab254" target="_blank" rel="noreferrer" className="hover:text-amber-600 transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>

      <button 
        onClick={toggleAgentMode}
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
          isAgentMode 
            ? 'bg-slate-900 text-white' 
            : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
        }`}
      >
        <UserCircle size={18} />
        <span className="text-sm font-semibold">{isAgentMode ? 'Agent Portal' : 'Agent Login'}</span>
      </button>
    </nav>
  );
};

const Hero = () => {
  const { setSearchParams } = useBookingStore();
  const [from, setFrom] = useState('Nairobi');
  const [to, setTo] = useState('Mombasa');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ origin: from, destination: to, date });
    toast.success(`Searching for buses from ${from} to ${to}`);
  };

  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e14e6186-dfb0-4cb5-a82a-fa7bcc0d2eb7/hero-bus-05503381-1777171844771.webp" 
          alt="Hero Bus" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/50 to-slate-50"></div>
      </div>

      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider uppercase bg-amber-100 text-amber-800 rounded-full">
            The Pinnacle of Road Travel
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
            Book Your Elite <br /><span className="text-amber-600">Travel Experience</span>
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            Travel in luxury across Kenya with EliteCab254. Premium seating, on-board refreshments, and reliable schedules.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white p-4 md:p-8 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 max-w-5xl mx-auto"
        >
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">From</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select 
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 appearance-none font-semibold text-slate-900"
                >
                  {TOWNS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-center md:pb-4">
              <div className="bg-slate-100 p-2 rounded-full cursor-pointer hover:bg-slate-200 transition-colors" onClick={() => {
                const temp = from;
                setFrom(to);
                setTo(temp);
              }}>
                <ArrowRightLeft className="text-slate-500 w-5 h-5" />
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">To</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select 
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 appearance-none font-semibold text-slate-900"
                >
                  {TOWNS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 font-semibold text-slate-900"
                />
              </div>
            </div>

            <div className="md:col-span-4 mt-4">
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Search Available Buses
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const BusList = () => {
  const { searchParams, setSelectedBus } = useBookingStore();
  
  if (!searchParams) return null;

  const filteredBuses = BUSES.filter(b => 
    b.origin === searchParams.origin && b.destination === searchParams.destination
  );

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-3xl font-bold text-slate-900">Available Buses</h3>
          <p className="text-slate-500">{searchParams.origin} to {searchParams.destination} • {searchParams.date}</p>
        </div>
        <div className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-semibold text-slate-600">
          {filteredBuses.length} results found
        </div>
      </div>

      <div className="space-y-6">
        {filteredBuses.length > 0 ? (
          filteredBuses.map((bus) => (
            <motion.div 
              key={bus.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex gap-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center relative overflow-hidden">
                    <img 
                       src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e14e6186-dfb0-4cb5-a82a-fa7bcc0d2eb7/bus-interior-pattern-410071ca-1777171844629.webp" 
                       alt="Bus" 
                       className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <BusIcon className="w-10 h-10 text-slate-400 group-hover:text-amber-600 transition-colors relative z-10" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xl font-bold text-slate-900">{bus.name}</h4>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        bus.type === 'Luxury' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {bus.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-slate-600 mt-2">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Departure</p>
                        <p className="font-bold text-slate-900">{bus.departure}</p>
                      </div>
                      <div className="w-12 h-px bg-slate-200"></div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Arrival</p>
                        <p className="font-bold text-slate-900">{bus.arrival}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 max-w-xs">
                  {bus.amenities.map(amenity => (
                    <div key={amenity} className="flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                      {amenity === 'WiFi' && <Wifi size={10} />}
                      {amenity === 'AC' && <Wind size={10} />}
                      {amenity === 'USB Charging' && <Battery size={10} />}
                      {amenity === 'Refreshments' && <Coffee size={10} />}
                      {amenity}
                    </div>
                  ))}
                </div>

                <div className="text-right flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Per Seat</p>
                    <p className="text-2xl font-black text-slate-900">KES {bus.price.toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedBus(bus)}
                    className="bg-amber-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-700 transition-all flex items-center gap-2 shadow-sm"
                  >
                    Select Seats
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <BusIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-900">No buses found</h4>
            <p className="text-slate-500">Try changing your search parameters or date.</p>
          </div>
        )}
      </div>
    </section>
  );
};

const BookingModal = () => {
  const { selectedBus, selectedSeats, toggleSeat, isAgentMode, addBooking, clearSelection } = useBookingStore();
  const [step, setStep] = useState<'seats' | 'details' | 'payment' | 'success'>('seats');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!selectedBus) return null;

  const total = selectedSeats.length * selectedBus.price;

  const handleBook = () => {
    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat');
      return;
    }
    setStep('details');
  };

  const handlePayment = () => {
    if (!name || !phone) {
      toast.error('Please fill in all details');
      return;
    }
    setStep('payment');
  };

  const simulateMpesa = () => {
    setIsProcessing(true);
    toast.info('Sending M-Pesa STK Push to ' + phone);
    
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
      addBooking({
        id: Math.random().toString(36).substr(2, 9),
        busId: selectedBus.id,
        seats: selectedSeats,
        passengerName: name,
        phoneNumber: phone,
        totalPrice: total,
        status: 'paid',
        isAgentBooking: isAgentMode
      });
      toast.success('Payment successful!');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={clearSelection}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{selectedBus.name}</h3>
            <p className="text-sm text-slate-500">{selectedBus.origin} → {selectedBus.destination}</p>
          </div>
          <button onClick={clearSelection} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {step === 'seats' && (
              <motion.div 
                key="seats"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <div className="bg-slate-50 p-6 rounded-2xl">
                  <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Users size={18} className="text-amber-600" />
                    Select Your Seats
                  </h4>
                  
                  <div className="grid grid-cols-4 gap-3 max-w-[240px] mx-auto">
                    {/* Driver */}
                    <div className="col-start-4 mb-8">
                      <div className="w-10 h-10 border-2 border-slate-300 rounded-lg flex items-center justify-center bg-slate-200">
                        <div className="w-6 h-4 bg-slate-400 rounded-sm"></div>
                      </div>
                      <p className="text-[8px] font-black text-center mt-1 uppercase text-slate-400">Driver</p>
                    </div>

                    {/* Seats */}
                    {Array.from({ length: 32 }).map((_, i) => {
                      const seatNum = i + 1;
                      const isBooked = !selectedBus.availableSeats.includes(seatNum);
                      const isSelected = selectedSeats.includes(seatNum);

                      return (
                        <button
                          key={seatNum}
                          disabled={isBooked}
                          onClick={() => toggleSeat(seatNum)}
                          className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all relative ${
                            isBooked 
                              ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                              : isSelected 
                                ? 'bg-amber-600 text-white shadow-lg shadow-amber-200 scale-110' 
                                : 'bg-white border-2 border-slate-200 text-slate-600 hover:border-amber-400'
                          }`}
                        >
                          {seatNum}
                          {isBooked && (
                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                              <X size={12} />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex justify-center gap-6 text-[10px] font-bold uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-white border border-slate-200 rounded-sm"></div>
                      <span>Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-slate-200 rounded-sm"></div>
                      <span>Booked</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-amber-600 rounded-sm"></div>
                      <span>Selected</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 mb-4">Fare Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-slate-600">
                        <span>Selected Seats ({selectedSeats.length})</span>
                        <span className="font-bold">{selectedSeats.join(', ') || 'None'}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Base Fare</span>
                        <span className="font-bold">KES {selectedBus.price.toLocaleString()}</span>
                      </div>
                      <div className="h-px bg-slate-100 my-4"></div>
                      <div className="flex justify-between text-xl font-black text-slate-900">
                        <span>Total Price</span>
                        <span className="text-amber-600 font-black">KES {total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handleBook}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg mt-8"
                  >
                    Continue to Details
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'details' && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-md mx-auto py-8"
              >
                <h4 className="text-2xl font-bold text-slate-900 mb-6 text-center">Passenger Details</h4>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 font-semibold text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">M-Pesa Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input 
                        type="tel" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0712 345 678"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 font-semibold text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="pt-4 space-y-4">
                    <button 
                      onClick={handlePayment}
                      className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg"
                    >
                      Review & Pay
                    </button>
                    <button 
                      onClick={() => setStep('seats')}
                      className="w-full text-slate-500 font-bold hover:text-slate-800 transition-colors"
                    >
                      Back to Seat Selection
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-md mx-auto py-8 text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-6">
                   <img 
                      src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e14e6186-dfb0-4cb5-a82a-fa7bcc0d2eb7/payment-illustration-fa070306-1777171844218.webp" 
                      alt="M-Pesa" 
                      className="w-full h-full object-contain"
                   />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">M-Pesa Express</h4>
                <p className="text-slate-500 mb-8">Click below to receive an STK Push on your phone to complete payment of KES {total.toLocaleString()}</p>

                <div className="bg-slate-50 p-6 rounded-2xl mb-8 text-left space-y-3 border border-slate-100">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Passenger</span>
                    <span className="font-bold text-slate-900">{name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Seats</span>
                    <span className="font-bold text-slate-900">{selectedSeats.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Phone</span>
                    <span className="font-bold text-slate-900">{phone}</span>
                  </div>
                </div>

                <button 
                  onClick={simulateMpesa}
                  disabled={isProcessing}
                  className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg flex items-center justify-center gap-3"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Waiting for PIN...
                    </>
                  ) : (
                    'Initiate M-Pesa Payment'
                  )}
                </button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto py-12 text-center"
              >
                <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-12 h-12 text-amber-600" />
                </div>
                <h4 className="text-3xl font-black text-slate-900 mb-2">Booking Confirmed!</h4>
                <p className="text-slate-500 mb-8">A confirmation SMS has been sent to {phone}. Show this screen or the SMS at the boarding point.</p>

                <div className="bg-slate-900 text-white p-8 rounded-3xl mb-8 relative overflow-hidden text-left shadow-2xl">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <BusIcon size={120} />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400">EliteCab254 Electronic Ticket</p>
                      <h5 className="text-xl font-bold">{selectedBus.name}</h5>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400">Date</p>
                        <p className="font-bold">May 24, 2025</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black uppercase text-slate-400">Time</p>
                        <p className="font-bold">{selectedBus.departure}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400">Seats</p>
                        <p className="text-2xl font-black">{selectedSeats.join(', ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black uppercase text-slate-400">Status</p>
                        <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold">PAID</div>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={clearSelection}
                  className="w-full bg-slate-100 text-slate-900 py-4 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all"
                >
                  Done
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-16 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-amber-600 p-2 rounded-lg">
            <BusIcon className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            EliteCab<span className="text-amber-600">254</span>
          </h1>
        </div>
        <p className="mb-8 max-w-sm leading-relaxed text-slate-300">
          The ultimate choice for luxury bus travel in Kenya. We connect you to your destination with unparalleled comfort, safety, and reliability.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all text-white">
            <Facebook size={20} />
          </a>
          <a href="https://twitter.com/elitecab254" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all text-white">
            <Twitter size={20} />
          </a>
          <a href="https://instagram.com/elitecab254" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all text-white">
            <Instagram size={20} />
          </a>
        </div>
        <p className="mt-6 text-sm font-bold text-amber-600">@elitecab254</p>
      </div>

      <div>
        <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Quick Links</h5>
        <ul className="space-y-4 text-sm font-medium">
          <li><a href="#" className="hover:text-amber-600 transition-colors">Find a Route</a></li>
          <li><a href="#" className="hover:text-amber-600 transition-colors">Booking Status</a></li>
          <li><a href="#" className="hover:text-amber-600 transition-colors">Agent Portal</a></li>
          <li><a href="#" className="hover:text-amber-600 transition-colors">Corporate Travel</a></li>
        </ul>
      </div>

      <div>
        <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Support</h5>
        <ul className="space-y-4 text-sm font-medium">
          <li><a href="#" className="hover:text-amber-600 transition-colors">Help Center</a></li>
          <li><a href="#" className="hover:text-amber-600 transition-colors">Contact Us</a></li>
          <li><a href="#" className="hover:text-amber-600 transition-colors">Refund Policy</a></li>
          <li><a href="#" className="hover:text-amber-600 transition-colors">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-6xl mx-auto border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest">
      <p>© 2025 EliteCab254. All rights reserved.</p>
      <div className="flex items-center gap-2">
        <ShieldCheck size={16} className="text-emerald-500" />
        <span>Secure Payments by M-Pesa</span>
      </div>
    </div>
  </footer>
);

const AgentDashboard = () => {
  const { bookings, toggleAgentMode } = useBookingStore();
  
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Agent Dashboard</h2>
            <p className="text-slate-500">Manage your bookings and view commissions.</p>
          </div>
          <button 
            onClick={toggleAgentMode}
            className="text-amber-600 font-bold hover:underline"
          >
            Back to Public Site
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Bookings</p>
            <p className="text-4xl font-black text-slate-900">{bookings.length}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Revenue</p>
            <p className="text-4xl font-black text-slate-900">KES {bookings.reduce((acc, curr) => acc + curr.totalPrice, 0).toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">My Commission (5%)</p>
            <p className="text-4xl font-black text-amber-600">KES {(bookings.reduce((acc, curr) => acc + curr.totalPrice, 0) * 0.05).toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest">
              <tr>
                <th className="px-6 py-4">Booking ID</th>
                <th className="px-6 py-4">Passenger</th>
                <th className="px-6 py-4">Bus</th>
                <th className="px-6 py-4">Seats</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <tr key={booking.id} className="text-sm">
                    <td className="px-6 py-4 font-mono">#{booking.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{booking.passengerName}</p>
                      <p className="text-xs text-slate-500">{booking.phoneNumber}</p>
                    </td>
                    <td className="px-6 py-4 font-medium">Elite Gold Express</td>
                    <td className="px-6 py-4 font-bold">{booking.seats.join(', ')}</td>
                    <td className="px-6 py-4 font-black">KES {booking.totalPrice.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-[10px] font-bold uppercase">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                    No bookings made yet. Start booking for clients to see them here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const { isAgentMode } = useBookingStore();

  return (
    <div className="min-h-screen bg-white selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      
      {isAgentMode ? (
        <AgentDashboard />
      ) : (
        <main>
          <Hero />
          <BusList />
          
          <section className="py-20 px-6 bg-slate-50">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="w-8 h-8 text-amber-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Secure Payments</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Every transaction is encrypted and secured by M-Pesa's industry-leading safety protocols.</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-amber-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Easy Scheduling</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Plan your trips with ease using our real-time schedule and seat availability system.</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Coffee className="w-8 h-8 text-amber-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Luxury Onboard</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Enjoy premium amenities including high-speed WiFi, AC, and refreshments on every trip.</p>
              </motion.div>
            </div>
          </section>
        </main>
      )}

      <Footer />
      <AnimatePresence>
        <BookingModal />
      </AnimatePresence>
      <Toaster position="top-right" expand={false} richColors />
    </div>
  );
}