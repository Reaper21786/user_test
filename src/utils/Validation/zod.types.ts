export interface USER {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  blockStatus: boolean;
  kyc: Kyc;
}

export interface Kyc {
  country: string;
  createdAt: Date;
}
