export interface Company {
  id: string;
  name: string;
  taxId: string;
  address: string;
  phone: string;
  email: string;
  logoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
