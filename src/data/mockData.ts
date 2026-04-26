import { Bus } from '../store/useBookingStore';

export const BUSES: Bus[] = [
  {
    id: '1',
    name: 'Elite Gold Express',
    type: 'Luxury',
    departure: '08:00 AM',
    arrival: '04:00 PM',
    origin: 'Nairobi',
    destination: 'Mombasa',
    price: 2500,
    availableSeats: [1, 2, 5, 6, 9, 10, 15, 16, 20, 21, 25, 26],
    amenities: ['WiFi', 'AC', 'USB Charging', 'Refreshments', 'Reclining Seats']
  },
  {
    id: '2',
    name: 'Elite Silver Shuttle',
    type: 'Executive',
    departure: '10:00 AM',
    arrival: '06:00 PM',
    origin: 'Nairobi',
    destination: 'Mombasa',
    price: 1800,
    availableSeats: [3, 4, 7, 8, 11, 12, 17, 18, 22, 23],
    amenities: ['WiFi', 'AC', 'USB Charging']
  },
  {
    id: '3',
    name: 'Elite Night Rider',
    type: 'Luxury',
    departure: '09:00 PM',
    arrival: '05:00 AM',
    origin: 'Nairobi',
    destination: 'Kisumu',
    price: 2200,
    availableSeats: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    amenities: ['WiFi', 'AC', 'Blankets', 'Refreshments']
  },
  {
    id: '4',
    name: 'Elite Business Class',
    type: 'Executive',
    departure: '07:30 AM',
    arrival: '03:30 PM',
    origin: 'Mombasa',
    destination: 'Nairobi',
    price: 1950,
    availableSeats: [14, 15, 16, 17, 18, 19, 20],
    amenities: ['WiFi', 'AC', 'Snacks']
  }
];

export const TOWNS = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Malindi', 'Diani'];