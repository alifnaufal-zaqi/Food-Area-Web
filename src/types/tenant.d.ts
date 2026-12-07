export type Tenant = {
  id: string;
  name: string;
  description: string | null;
  phoneNumber: string;
  status: "ACTIVE" | "INACTIVE";
  logoUrl: string;
  logoPath: string;
};

export type TenantUser = {
  id: string;
  role: "OWNER" | "STAFF";
  status: "ACTIVE" | "INACTIVE";
  email: string;
  fullName: string;
  photoProfileUrl: string;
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

export type TenantUserFormState = {
  status?: string;
  errors?: {
    firstName?: string[];
    lastName?: string[];
    email?: string[];
    password?: string[];
    phoneNumber?: string[];
    gender?: string[];
    role?: string[];
    status?: string[];
    _form?: string[];
  };
};
