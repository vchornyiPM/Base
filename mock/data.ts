export interface Unit {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  status: 'online' | 'offline' | 'fault';
  totalChargers: number;
  availableChargers: number;
  batteryLevels: number[];
  lastHeartbeat: string;
  maintenanceFlag: boolean;
  maintenanceNote?: string;
}

export interface Session {
  id: string;
  unitId: string;
  unitName: string;
  chargerId: string;
  startTime: string;
  endTime?: string;
  duration?: number;
  cost?: number;
  status: 'active' | 'completed';
}

export interface PaymentMethod {
  id: string;
  type: 'visa' | 'mastercard';
  last4: string;
  expiry: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'operator';
  paymentMethods: PaymentMethod[];
}

export interface FaultAlert {
  id: string;
  unitId: string;
  unitName: string;
  type: 'offline' | 'charger_error' | 'battery_fault' | 'low_battery';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export const mockUnits: Unit[] = [
  {
    id: 'unit-001',
    name: 'King\'s Cross Station',
    address: 'Euston Rd, London N1C 4TB',
    latitude: 51.5322,
    longitude: -0.1240,
    status: 'online',
    totalChargers: 6,
    availableChargers: 4,
    batteryLevels: [92, 87, 100, 75, 0, 0],
    lastHeartbeat: '2 min ago',
    maintenanceFlag: false,
  },
  {
    id: 'unit-002',
    name: 'Shoreditch High Street',
    address: '125 Shoreditch High St, London E1 6JE',
    latitude: 51.5234,
    longitude: -0.0764,
    status: 'online',
    totalChargers: 4,
    availableChargers: 1,
    batteryLevels: [45, 0, 0, 88],
    lastHeartbeat: '1 min ago',
    maintenanceFlag: false,
  },
  {
    id: 'unit-003',
    name: 'Canary Wharf Mall',
    address: 'Canada Square, London E14 5AB',
    latitude: 51.5054,
    longitude: -0.0235,
    status: 'online',
    totalChargers: 8,
    availableChargers: 6,
    batteryLevels: [100, 95, 88, 92, 100, 78, 0, 0],
    lastHeartbeat: '30 sec ago',
    maintenanceFlag: false,
  },
  {
    id: 'unit-004',
    name: 'South Bank Centre',
    address: 'Belvedere Rd, London SE1 8XX',
    latitude: 51.5065,
    longitude: -0.1162,
    status: 'fault',
    totalChargers: 4,
    availableChargers: 0,
    batteryLevels: [0, 0, 12, 0],
    lastHeartbeat: '45 min ago',
    maintenanceFlag: true,
    maintenanceNote: 'Lock mechanism jammed on slot 2. Battery fault on slot 4.',
  },
  {
    id: 'unit-005',
    name: 'Camden Market',
    address: 'Camden Lock Pl, London NW1 8AF',
    latitude: 51.5414,
    longitude: -0.1465,
    status: 'offline',
    totalChargers: 4,
    availableChargers: 0,
    batteryLevels: [0, 0, 0, 0],
    lastHeartbeat: '3 hours ago',
    maintenanceFlag: true,
    maintenanceNote: 'Unit offline — power supply issue. Engineer dispatched.',
  },
];

export const mockSessions: Session[] = [
  {
    id: 'sess-001',
    unitId: 'unit-001',
    unitName: 'King\'s Cross Station',
    chargerId: 'CHG-001A',
    startTime: '2026-02-13T10:30:00Z',
    endTime: '2026-02-13T12:15:00Z',
    duration: 105,
    cost: 3.50,
    status: 'completed',
  },
  {
    id: 'sess-002',
    unitId: 'unit-003',
    unitName: 'Canary Wharf Mall',
    chargerId: 'CHG-003B',
    startTime: '2026-02-12T14:00:00Z',
    endTime: '2026-02-12T15:30:00Z',
    duration: 90,
    cost: 3.00,
    status: 'completed',
  },
  {
    id: 'sess-003',
    unitId: 'unit-002',
    unitName: 'Shoreditch High Street',
    chargerId: 'CHG-002A',
    startTime: '2026-02-11T09:00:00Z',
    endTime: '2026-02-11T09:45:00Z',
    duration: 45,
    cost: 1.50,
    status: 'completed',
  },
  {
    id: 'sess-004',
    unitId: 'unit-001',
    unitName: 'King\'s Cross Station',
    chargerId: 'CHG-001C',
    startTime: '2026-02-10T16:20:00Z',
    endTime: '2026-02-10T18:20:00Z',
    duration: 120,
    cost: 4.00,
    status: 'completed',
  },
  {
    id: 'sess-005',
    unitId: 'unit-003',
    unitName: 'Canary Wharf Mall',
    chargerId: 'CHG-003A',
    startTime: '2026-02-09T11:00:00Z',
    endTime: '2026-02-09T11:30:00Z',
    duration: 30,
    cost: 1.00,
    status: 'completed',
  },
];

export const mockPaymentMethods: PaymentMethod[] = [
  { id: 'pm-001', type: 'visa', last4: '4242', expiry: '08/28', isDefault: true },
  { id: 'pm-002', type: 'mastercard', last4: '8888', expiry: '12/27', isDefault: false },
];

export const mockUser: User = {
  id: 'user-001',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  role: 'user',
  paymentMethods: mockPaymentMethods,
};

export const mockOperator: User = {
  id: 'op-001',
  name: 'Sam Field',
  email: 'sam@base-grid.co',
  role: 'operator',
  paymentMethods: [],
};

export const mockAlerts: FaultAlert[] = [
  {
    id: 'alert-001',
    unitId: 'unit-004',
    unitName: 'South Bank Centre',
    type: 'charger_error',
    message: 'Lock mechanism jammed on slot 2',
    timestamp: '2026-02-13T08:15:00Z',
    resolved: false,
  },
  {
    id: 'alert-002',
    unitId: 'unit-004',
    unitName: 'South Bank Centre',
    type: 'battery_fault',
    message: 'Battery fault detected on slot 4',
    timestamp: '2026-02-13T08:16:00Z',
    resolved: false,
  },
  {
    id: 'alert-003',
    unitId: 'unit-005',
    unitName: 'Camden Market',
    type: 'offline',
    message: 'Unit offline — no heartbeat for 3 hours',
    timestamp: '2026-02-13T06:00:00Z',
    resolved: false,
  },
  {
    id: 'alert-004',
    unitId: 'unit-002',
    unitName: 'Shoreditch High Street',
    type: 'low_battery',
    message: 'Charger slot 1 battery below 50%',
    timestamp: '2026-02-13T09:30:00Z',
    resolved: true,
  },
];
