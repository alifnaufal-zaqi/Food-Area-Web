export type Tenant = {
  id: string;
  name: string;
  description: string | null;
  phoneNumber: string;
  status: "ACTIVE" | "INACTIVE";
  logoUrl: string;
  logoPath: string;
};

export type StatusTenantOption = { label: string; value: "ACTIVE" | "INACTIVE" | null };

export type TenantFormState = {
  status?: string;
  errors?: {
    name?: string[];
    description?: string[];
    phoneNumber?: string[];
    status?: string[];
    logo?: string[];
    _form?: string[];
  };
};
