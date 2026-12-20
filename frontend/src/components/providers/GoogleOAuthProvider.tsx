"use client";

import { GoogleOAuthProvider as GoogleProvider } from "@react-oauth/google";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function GoogleOAuthWrapper({ children }: Props) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!clientId) {
    throw new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set");
  }

  return (
    <GoogleProvider clientId={clientId}>
      {children}
    </GoogleProvider>
  );
}