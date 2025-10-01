export type Motorcycle = {
  id: string;
  make: string;
  model: string;
  year: number;
  engine_size: number;
  type: 'Sport' | 'Cruiser' | 'Adventure' | 'Naked' | 'Touring';
  specs: {
    power_hp: number;
    torque_nm: number;
    weight_kg: number;
    seat_height_mm: number;
  };
  image_ids: string[];
  description: string;
};
