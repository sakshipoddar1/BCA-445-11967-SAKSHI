export interface Address {
  id: number;
  line1: string;
  city: string;
  state: string;
  zip: string;
}

export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  addresses?: Address[];
}
