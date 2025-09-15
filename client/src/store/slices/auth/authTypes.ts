export type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

export type AuthState = {
  token: string | null;
  user: User | null;
  loading: boolean;
  message: string | null;
  errors: Record<string, string> | null;
};
