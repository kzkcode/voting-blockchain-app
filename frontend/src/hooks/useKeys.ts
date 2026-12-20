"use client";

import { useCallback } from "react";
import { generateKeyPair } from "@/utils/crypto";

export function useKeys() {
  const saveKeys = useCallback(() => {
    // localStorage はブラウザでのみ使用できる
    if (typeof window === "undefined") return;

    const { privateKey, publicKey } = generateKeyPair();

    window.localStorage.setItem("privateKey", privateKey);
    window.localStorage.setItem("publicKey", publicKey);
  }, []);

  const getKeys = useCallback(() => {
    if (typeof window === "undefined") {
      return {
        privateKey: null,
        publicKey: null,
      };
    }

    return {
      privateKey: window.localStorage.getItem("privateKey"),
      publicKey: window.localStorage.getItem("publicKey"),
    };
  }, []);

  return { saveKeys, getKeys };
}
