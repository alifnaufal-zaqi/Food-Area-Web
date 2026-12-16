export type Menu = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number;
  stock: number;
  isAvailable: boolean;
  imageUrl: string;
  imagePath: string;
};

export type MenuFormState = {
  status?: string;
  errors?: {
    name?: string[];
    description?: string[];
    category?: string[];
    price?: string[];
    stock?: string[];
    isAvailable?: string[];
    image?: string[];
    _form?: string[];
  };
};
