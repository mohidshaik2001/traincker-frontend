import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "@/store/UseAuthStore";

interface AuthLayoutProps {
  children: React.ReactNode;
  authentication: boolean;
}

export default function AuthLayout({
  children,
  authentication,
}: AuthLayoutProps) {
  const navigate = useNavigate();

  const authStatus = useAuthStore((state) => state.authStatus);
  const isLoading = useAuthStore((state) => state.isLoading);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);

  useEffect(() => {
    if (authentication && authStatus != authentication) {
      navigate("/login");
    } else if (!authentication && authStatus != authentication) {
      navigate("/");
    }
    setIsLoading(false);
  }, [authStatus, authentication, navigate]);

  return isLoading ? <h1>Loading...</h1> : <>{children}</>;
}
