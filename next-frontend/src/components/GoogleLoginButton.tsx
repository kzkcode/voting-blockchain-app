"use client";

import { GoogleLogin } from "@react-oauth/google";

export default function GoogleLoginButton() {
  return (
    <GoogleLogin
      onSuccess={async (credentialResponse) => {
        try {
          const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

          if (!backendUrl || !credentialResponse.credential) {
            console.error("Backend URL or Google credential is missing.");
            return;
          }

          const response = await fetch(`${backendUrl}/auth/google`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              credential: credentialResponse.credential,
            }),
          });

          if (!response.ok) {
            throw new Error(`Google authentication failed: ${response.status}`);
          }

          const data = await response.json();

          if (!data.access_token) {
            throw new Error("Access token was not returned by the backend.");
          }

          localStorage.setItem("access_token", data.access_token);
          console.log("Google login successful. Access token saved.");
        } catch (error) {
          console.error("Google login failed:", error);
        }
      }}
      onError={() => {
        console.error("Google Login Failed");
      }}
    />
  );
}
