"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import type { SessionUser } from "@/types/auth";
import {
  getAccountModeStorageKey,
  getDefaultAccountMode,
  type AccountMode,
} from "@/lib/account-mode";

const SessionUserContext = createContext<SessionUser | null>(null);
const SessionUserSetterContext = createContext<
  Dispatch<SetStateAction<SessionUser | null>> | null
>(null);
const AccountModeContext = createContext<AccountMode | null>(null);
const AccountModeSetterContext = createContext<
  Dispatch<SetStateAction<AccountMode>> | null
>(null);

export function SessionUserProvider({
  user,
  children,
}: {
  user: SessionUser | null;
  children: ReactNode;
}) {
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(user);
  const [accountMode, setAccountMode] = useState<AccountMode>(() =>
    getDefaultAccountMode(user),
  );

  // Keep client state aligned when the provider receives a newer server user.
  useEffect(() => {
    setSessionUser(user);
  }, [user]);

  useEffect(() => {
    if (!user) {
      setAccountMode("client");
      return;
    }

    const nextDefaultMode = getDefaultAccountMode(user);

    if (typeof window === "undefined") {
      setAccountMode(nextDefaultMode);
      return;
    }

    const storedMode = window.localStorage.getItem(
      getAccountModeStorageKey(user.id),
    );

    if (storedMode === "artisan" || storedMode === "client") {
      setAccountMode(storedMode === "artisan" ? "artisan" : "client");
      return;
    }

    setAccountMode(nextDefaultMode);
  }, [user]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!user) {
      return;
    }

    if (accountMode === "artisan" && getDefaultAccountMode(user) !== "artisan") {
      setAccountMode("client");
      return;
    }

    window.localStorage.setItem(
      getAccountModeStorageKey(user.id),
      accountMode,
    );
  }, [accountMode, user]);

  return (
    <SessionUserSetterContext.Provider value={setSessionUser}>
      <AccountModeSetterContext.Provider value={setAccountMode}>
        <AccountModeContext.Provider value={accountMode}>
          <SessionUserContext.Provider value={sessionUser}>
            {children}
          </SessionUserContext.Provider>
        </AccountModeContext.Provider>
      </AccountModeSetterContext.Provider>
    </SessionUserSetterContext.Provider>
  );
}

export function useSessionUser() {
  return useContext(SessionUserContext);
}

export function useSetSessionUser() {
  return useContext(SessionUserSetterContext);
}

export function useAccountMode() {
  return useContext(AccountModeContext);
}

export function useSetAccountMode() {
  return useContext(AccountModeSetterContext);
}
