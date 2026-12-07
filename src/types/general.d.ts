export type FormState = {
  errors?: {
    _form?: string[];
  };
  status?: string;
};

export type Preview = { file?: File; displayUrl: string };

export type OptionSelect<T> = {
  label: string;
  value: T;
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
  meta?: { page: number; limit: number; total: number };
};
