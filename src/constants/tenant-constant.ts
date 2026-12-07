import { OptionSelect } from "@/types/general";

export const TENANT_STATUS_CONSTANT: OptionSelect<"ACTIVE" | "INACTIVE" | null>[] = [
  {
    label: "Semua",
    value: null,
  },
  {
    label: "Aktif",
    value: "ACTIVE",
  },
  {
    label: "Tidak Aktif",
    value: "INACTIVE",
  },
];

export const TENANT_USER_STATUS_CONSTANT = [...TENANT_STATUS_CONSTANT];

export const TENANT_USER_ROLE_CONSTANT: OptionSelect<"OWNER" | "STAFF" | null>[] = [
  {
    label: "Semua",
    value: null,
  },
  {
    label: "Owner",
    value: "OWNER",
  },
  {
    label: "Staff",
    value: "STAFF",
  },
];

export const TENANT_USER_GENDER_CONSTANT: OptionSelect<"MALE" | "FEMALE" | "UNKNOWN">[] = [
  {
    label: "Laki-laki",
    value: "MALE",
  },
  {
    label: "Perempuan",
    value: "FEMALE",
  },
  {
    label: "Tidak diketahui",
    value: "UNKNOWN",
  },
];

export const INITIAL_TENANT_FORM = {
  name: "",
  description: "",
  phoneNumber: "",
  status: "",
  logo: "",
};

export const INITIAL_TENANT_USER_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  phoneNumber: "",
  gender: "",
  role: "",
  status: "",
};

export const INITIAL_STATE_TENANT_FORM = {
  status: "idle",
  errors: {
    name: [],
    description: [],
    phoneNumber: [],
    status: [],
    logo: [],
    _form: [],
  },
};

export const INITIAL_STATE_TENANT_USER_FORM = {
  status: "idle",
  errors: {
    firstName: [],
    lastName: [],
    email: [],
    password: [],
    phoneNumber: [],
    gender: [],
    role: [],
    status: [],
    _form: [],
  },
};
