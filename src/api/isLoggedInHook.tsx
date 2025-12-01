"use client";
import { authActions } from "@/api/AuthSlices";
import { RootState } from "@/api/store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useIsLoggedIn = (): boolean => {
  const { token, tokenExpiry } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const hasLoggedOut = useRef(false);
  const isRedirectablePath = ["/login", "/signup", "/", "/reset"].includes(
    pathname
  );

  const handleLogout = () => {
    if (!hasLoggedOut.current) {
      hasLoggedOut.current = true;
      dispatch(authActions.logout());
      dispatch(authActions.setUserName(null));
      dispatch(authActions.setDefaultCurrency(null));
      if (isRedirectablePath) {
        router.push(`/login`);
      }
    }
  };

  const tokenExpiryDate = useMemo(() => new Date(tokenExpiry), [tokenExpiry]);

  useEffect(() => {
    if (!hasLoggedOut.current && tokenExpiryDate < new Date()) {
      if (
        (!token || (token && tokenExpiryDate < new Date())) &&
        !isRedirectablePath
      ) {
        handleLogout();
        router.push(`/login`);
      }
    }
  }, [token, tokenExpiry]);

  if (!token) return false;

  try {
    return tokenExpiryDate > new Date();
  } catch {
    return false;
  }
};
