import { StatusTenantOption } from "@/types/tenant";

export const TENANT_STATUS_CONSTANT = [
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

export const INITIAL_TENANT_FORM = {
  name: "",
  description: "",
  phoneNumber: "",
  status: "",
  logo: "",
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
