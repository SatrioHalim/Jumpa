import { useState } from "react";

const useRegister = () => {
  const [visiblePassword, setVisiblePassword] = useState({
    password: false,
    passwordConfirmation: false,
  });

  const handleVisiblePassword = (key: "password" | "passwordConfirmation") => {
    setVisiblePassword((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  return {
    visiblePassword,
    handleVisiblePassword,
  };
};

export default useRegister;
