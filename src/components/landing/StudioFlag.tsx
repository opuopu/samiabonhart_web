"use client";

import { createContext, useContext, type ReactNode } from "react";

// Nav and Footer are used in server and client pages, so the layout passes the answer down.
const StudioFlag = createContext(false);

export const useStudioOn = () => useContext(StudioFlag);

export function StudioFlagProvider({ value, children }: { value: boolean; children: ReactNode }) {
  return <StudioFlag.Provider value={value}>{children}</StudioFlag.Provider>;
}
