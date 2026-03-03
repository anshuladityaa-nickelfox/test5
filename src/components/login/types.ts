interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginError {
  message: string;
}

interface LoginProps {
  onSubmit: (credentials: LoginCredentials) => void;
  error?: LoginError;
}

export { LoginProps, LoginCredentials, LoginError };
