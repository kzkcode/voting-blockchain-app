import { GoogleLogin } from "@react-oauth/google";

export default function GoogleLoginButton() {
  return (
    <GoogleLogin
      onSuccess={async (credentialResponse) => {
        console.log("Google Login Success");
        console.log(credentialResponse);

        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/auth/google`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              credential: credentialResponse.credential,
            }),
          }
        );

        const data = await response.json();

        // JWTを保存
        localStorage.setItem(
          "access_token",
          data.access_token
        );

        console.log("JWT Saved");
        console.log(data);
      }}
      onError={() => {
        console.log("Google Login Failed");
      }}
    />
  );
}