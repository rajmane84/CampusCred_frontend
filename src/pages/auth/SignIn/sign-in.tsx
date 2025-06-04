import { useForm } from "react-hook-form";
import { ErrorMessage } from "../../../components";
import { signInSchema } from "../../../utils/schemas";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GoogleLoginApi, SignInApi } from "../../../utils/axiosInstances";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { PersonalInfo } from "./index";

export type SignInFormData = z.infer<typeof signInSchema>;

const SignIn = () => {

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  async function handleSignIn(data: SignInFormData): Promise<void> {
    const response = await SignInApi("/api/v1/users/sign-up", {
      data,
      withCredentials: true
    })
    console.log(response);
    navigate("/home");
  }

  async function googleResponse(authResult: any) {
    try {
      if (authResult['code']) {
        const code = authResult["code"];
        const response = await GoogleLoginApi(`/google?code=${code}`);

        const { accessToken } = response.data.data;
        localStorage.setItem("accessToken", accessToken);
        //need to inform the store too
        navigate("/home");
      }
    } catch (error) {
      console.log(error);
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: googleResponse,
    onError: googleResponse,
    flow: "auth-code"
  })

  const { mutate, isError, isPending, error: signInError } = useMutation({
    mutationFn: handleSignIn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["signin"],
        exact: true,
      })
    }
  })

  function onSubmit(data: SignInFormData) {
    console.log(data);
    mutate(data);
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-start space-y-4">
        
        {/* Heading */}
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold">Login</h1>
          <p className="text-neutral-600">
            Enter your email below to login to your account
          </p>
        </div>

        {/* Error message */}
        {isError && <ErrorMessage error={signInError} />}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <PersonalInfo register={register} errors={errors} isPending={isPending} />
        </form>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-800"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-neutral-600">
              Or continue with
            </span>
          </div>
        </div>

        <button
          onClick={googleLogin}
          type="button"
          className="w-full py-2 px-4 rounded-md border border-neutral-800 text-black font-medium 
          hover:bg-neutral-400 transition-colors focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-neutral-300 focus:ring-offset-neutral-500"
        >
          Login with Google
        </button>

        <div className="text-center text-sm text-neutral-600">
          Don't have an account?{' '}
          <a href="/sign-up" className="text-blue-500 hover:underline hover:text-blue-600">
            Sign up
          </a>
        </div>
      </div>
    </div>
  )
}

export default SignIn;
