"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export const TYPES = ["Wedding photography", "Photo framing", "Wholesale frames", "Production project"] as const;
export type EnquiryType = (typeof TYPES)[number];

type Ctx = {
  type: EnquiryType;
  message: string;
  setType: (t: EnquiryType) => void;
  setMessage: (m: string) => void;
  prefill: (t: EnquiryType, m?: string) => void;
};

const EnquiryCtx = createContext<Ctx | null>(null);

/** Lets any section pre-fill the contact form (enquiry type and message). */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [type, setType] = useState<EnquiryType>("Wedding photography");
  const [message, setMessage] = useState("");
  const prefill = useCallback((t: EnquiryType, m?: string) => {
    setType(t);
    if (m !== undefined) setMessage(m);
  }, []);
  return <EnquiryCtx.Provider value={{ type, message, setType, setMessage, prefill }}>{children}</EnquiryCtx.Provider>;
}

export function useEnquiry() {
  const c = useContext(EnquiryCtx);
  if (!c) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return c;
}

export function EnquiryLink({ type, message, className, children }: { type: EnquiryType; message?: string; className?: string; children: ReactNode }) {
  const { prefill } = useEnquiry();
  return (
    <a href="#contact" className={className} onClick={() => prefill(type, message)}>
      {children}
    </a>
  );
}
