import { create } from 'zustand';

export interface Bus {
  id: string;
  name: string;
  type: 'Luxury' | 'Executive' | 'Standard';
  departure: string;
  arrival: string;
  origin: string;
  destination: string;
  price: number;
  availableSeats: number[];
  amenities: string[];
}

export interface Booking {
  id: string;
  busId: string;
  seats: number[];
  passengerName: string;
  phoneNumber: string;
  totalPrice: number;
  status: 'pending' | 'paid' | 'cancelled';
  isAgentBooking: boolean;
}

interface BookingState {
  buses: Bus[];
  selectedBus: Bus | null;
  selectedSeats: number[];
  searchParams: { origin: string; destination: string; date: string } | null;
  bookings: Booking[];
  isAgentMode: boolean;

  setBuses: (buses: Bus[]) => void;
  setSelectedBus: (bus: Bus | null) => void;
  toggleSeat: (seat: number) => void;
  setSearchParams: (params: { origin: string; destination: string; date: string } | null) => void;
  addBooking: (booking: Booking) => void;
  toggleAgentMode: () => void;
  clearSelection: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  buses: [],
  selectedBus: null,
  selectedSeats: [],
  searchParams: null,
  bookings: [],
  isAgentMode: false,

  setBuses: (buses) => set({ buses }),
  setSelectedBus: (bus) => set({ selectedBus: bus, selectedSeats: [] }),
  toggleSeat: (seat) => set((state) => ({
    selectedSeats: state.selectedSeats.includes(seat)
      ? state.selectedSeats.filter((s) => s !== seat)
      : [...state.selectedSeats, seat]
  })),
  setSearchParams: (params) => set({ searchParams: params }),
  addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, booking] })),
  toggleAgentMode: () => set((state) => ({ isAgentMode: !state.isAgentMode })),
  clearSelection: () => set({ selectedBus: null, selectedSeats: [] }),
}));