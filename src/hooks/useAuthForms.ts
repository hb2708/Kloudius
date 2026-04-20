import { useCallback, useState } from "react";
import { useAuth } from "../context/AuthContext";

interface FormErrors {
  [key: string]: string;
}

export const useLoginForm = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = useCallback(() => {
    const newErrors: FormErrors = {};
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [email, password]);

  const handleLogin = useCallback(async () => {
    if (!validate()) return;

    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);

    if (!result.success) {
      setErrors({ form: result.message || "Authentication failed" });
    }
  }, [email, password, login, validate]);

  const clearError = (field: string) => {
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: "", form: "" }));
    }
  };

  return {
    email,
    password,
    setEmail,
    setPassword,
    errors,
    isLoading,
    handleLogin,
    clearError,
  };
};

export const useSignupForm = () => {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = useCallback(() => {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Full name is required";

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, email, password]);

  const handleSignup = useCallback(async () => {
    if (!validate()) return;

    setIsLoading(true);
    const result = await signup(name, email, password);
    setIsLoading(false);

    if (!result.success) {
      setErrors({ form: result.message || "Signup failed" });
    }
  }, [name, email, password, signup, validate]);

  const clearError = (field: string) => {
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: "", form: "" }));
    }
  };

  return {
    name,
    email,
    password,
    setName,
    setEmail,
    setPassword,
    errors,
    isLoading,
    handleSignup,
    clearError,
  };
};
