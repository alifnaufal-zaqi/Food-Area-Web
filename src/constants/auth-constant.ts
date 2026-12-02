export const INITIAL_STATE_PROFILE = {
  id: "",
  email: "",
  role: "",
  createdAt: "",
  firstName: "",
  lastName: "",
  bio: "",
  phoneNumber: "",
  gender: "",
  photoProfileUrl: "",
  photoProfilePath: "",
};

export const INITIAL_STATE_LOGIN_FORM = {
  status: "idle",
  errors: {
    email: [],
    password: [],
    _form: [],
  },
};

export const INITIAL_STATE_REGISTER_FORM = {
  status: "idle",
  errors: {
    firstName: [],
    lastName: [],
    email: [],
    password: [],
    _form: [],
  },
};

export const INITIAL_LOGIN_FORM = {
  email: "",
  password: "",
};

export const INITIAL_REGISTER_FORM = {
  firstName: "",
  lastName: "",
  ...INITIAL_LOGIN_FORM,
};
