import { useGoogleLogin } from "@react-oauth/google";
import { GoogleLoginApi } from "../../../utils/axiosInstances";
import { useNavigate } from "react-router-dom";
import { HandleError } from "../../../components";
import type { GoogleSignInResponseData } from "./types";

const GoogleLogin = () => {
  const navigate = useNavigate();

  async function googleResponse(authResult: any) {
    try {
      if (authResult["code"]) {
        const code = authResult["code"];
        const response = await GoogleLoginApi<GoogleSignInResponseData>(
          `/google?code=${code}`,
        );
        console.log("response", response.data);
        const { accessToken } = response.data.data;
        localStorage.setItem("accessToken", accessToken);
        //need to inform the store too
        navigate("/home");
      }
    } catch (error) {
      HandleError(error, "Failed to log in with Google");
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: googleResponse,
    onError: googleResponse,
    flow: "auth-code",
  });

  return (
    <button
      onClick={googleLogin}
      type="button"
      className="w-full py-2 px-4 rounded-md border border-neutral-800 text-black font-medium 
          hover:bg-neutral-400 transition-colors focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-neutral-300 focus:ring-offset-neutral-500"
    >
      Login with Google
    </button>
  );
};

export default GoogleLogin;
