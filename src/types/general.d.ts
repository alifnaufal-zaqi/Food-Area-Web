export type FormState = {
  errors?: {
    _form?: string[];
  };
  status?: string;
};

export type Preview = { file?: File; displayUrl: string };

export type OptionSelect = { label: string; value: string };

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
  meta?: { page: number; limit: number; total: number };
};
