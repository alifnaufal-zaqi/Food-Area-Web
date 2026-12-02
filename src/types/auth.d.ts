export type Profile = {
  id: string;
  tenantId?: string | null;
  email: string;
  role: "ADMIN" | "TENANT" | "USER";
  createdAt: string;
  firstName: string | null;
  lastName: string | null;
  bio: string | null;
  phoneNumber: string | null;
  gender: string | null;
  photoProfileUrl: string | null;
  photoProfilePath: string | null;
};

export type RegisterFormState = {
  status?: string;
  errors?: {
    email?: string[];
    password?: string[];
    firstname?: string[];
    lastname?: string[];
    _form?: string[];
  };
};

export type LoginFormState = {
  status?: string;
  errors?: {
    email?: string[];
    password?: string[];
    _form?: string[];
  };
};
