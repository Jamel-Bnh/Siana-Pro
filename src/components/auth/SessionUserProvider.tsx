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

const SessionUserContext = createContext<SessionUser | null>(null);
const SessionUserSetterContext = createContext<
  Dispatch<SetStateAction<SessionUser | null>> | null
>(null);

export function SessionUserProvider({
  user,
  children,
}: {
  user: SessionUser | null;
  children: ReactNode;
}) {
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(user);

  // Keep client state aligned when the provider receives a newer server user.
  useEffect(() => {
    setSessionUser(user);
  }, [user]);

  return (
    <SessionUserSetterContext.Provider value={setSessionUser}>
      <SessionUserContext.Provider value={sessionUser}>
        {children}
      </SessionUserContext.Provider>
    </SessionUserSetterContext.Provider>
  );
}

export function useSessionUser() {
  return useContext(SessionUserContext);
}

export function useSetSessionUser() {
  return useContext(SessionUserSetterContext);
}
