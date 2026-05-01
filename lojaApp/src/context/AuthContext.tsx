import React, { createContext, useState, ReactNode } from "react";

type AuthContextType = {
  name: string;
  setName: (name: string) => void;
};

export const AuthContext = createContext<AuthContextType>({
  name: "",
  setName: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [name, setName] = useState("");

  return (
    <AuthContext.Provider value={{ name, setName }}>
      {children}
    </AuthContext.Provider>
  );
};
