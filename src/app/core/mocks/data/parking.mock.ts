import { ParkingSpot } from '@domain/entities/parking-spot.model';

export const MOCK_FIXED_PARKING: ParkingSpot = {
  id: 'park-012',
  buildingId: 'bld-001',
  spotNumber: 'B-12',
  floor: -1,
  section: 'Sector B',
  type: 'FIXED',
  isAvailable: false,
  assignedToApartmentId: 'apt-101',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2025-03-01'),
};

export const MOCK_VISITOR_PARKING: ParkingSpot[] = [
  {
    id: 'park-v01',
    buildingId: 'bld-001',
    spotNumber: 'V-01',
    floor: -2,
    section: 'Visitas',
    type: 'VISITOR',
    isAvailable: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'park-v02',
    buildingId: 'bld-001',
    spotNumber: 'V-02',
    floor: -2,
    section: 'Visitas',
    type: 'VISITOR',
    isAvailable: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'park-v03',
    buildingId: 'bld-001',
    spotNumber: 'V-03',
    floor: -2,
    section: 'Visitas',
    type: 'VISITOR',
    isAvailable: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];
