import { OptionSelect } from "@/types/general";

export const MENU_AVAILABILITY_FILTER: OptionSelect<boolean | null>[] = [
  {
    label: "Semua",
    value: null,
  },
  {
    label: "Tersedia",
    value: true,
  },
  {
    label: "Tidak Tersedia",
    value: false,
  },
];

export const INITIAL_MENU_FORM = {
  name: "",
  description: "",
  category: "",
  price: "",
  stock: "",
  isAvailable: "",
  image: "",
};

export const INITIAL_STATE_MENU_FORM = {
  status: "idle",
  errors: {
    name: [],
    description: [],
    category: [],
    price: [],
    stock: [],
    isAvailable: [],
    image: [],
    _form: [],
  },
};
