/**
 * Domain constants for traffic signals, density levels, and vehicle types.
 * The Raspberry Pi and mobile app share these labels via Supabase.
 */

export const TrafficSignal = {
  GREEN: 'green',
  YELLOW: 'yellow',
  RED: 'red',
};

export const TrafficDensity = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const VehicleType = {
  CAR: 'car',
  MOTORCYCLE: 'motorcycle',
  TRICYCLE: 'tricycle',
  BUS: 'bus',
  TRUCK: 'truck',
  EMERGENCY: 'emergency',
};

/** Human-readable labels for display in the UI */
export const VehicleTypeLabels = {
  [VehicleType.CAR]: 'Cars',
  [VehicleType.MOTORCYCLE]: 'Motorcycles',
  [VehicleType.TRICYCLE]: 'Tricycles',
  [VehicleType.BUS]: 'Buses',
  [VehicleType.TRUCK]: 'Trucks',
  [VehicleType.EMERGENCY]: 'Emergency Vehicles',
};

export const SystemEventType = {
  CAMERA_CONNECTED: 'camera_connected',
  CAMERA_DISCONNECTED: 'camera_disconnected',
  ESP32_CONNECTED: 'esp32_connected',
  ESP32_DISCONNECTED: 'esp32_disconnected',
  SYSTEM_RESTART: 'system_restart',
  ERROR: 'error',
};

export const UserRole = {
  ADMIN: 'admin',
  OPERATOR: 'operator',
  VIEWER: 'viewer',
};
