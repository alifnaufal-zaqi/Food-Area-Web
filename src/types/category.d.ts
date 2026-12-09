export type MenuCategory = {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
};

export type CategoryMenuFormState = {
  status?: string;
  errors?: {
    name?: string[];
    description?: string[];
    _form?: string[];
  };
};
