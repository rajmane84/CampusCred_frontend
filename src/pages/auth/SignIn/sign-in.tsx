import { useForm } from "react-hook-form";
import { ErrorMessage } from "../../../components"
import { signInSchema } from "../../../utils/schemas";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GoogleLoginApi, SignInApi } from "../../../utils/axiosInstances";
import { useNavigate } from "react-router-dom";
import {useGoogleLogin} from "@react-oauth/google"

export type SignInFormData = z.infer<typeof signInSchema>;

const SignIn = () => {

  const [showPassword, setShowPassword] = useState(false);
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
      if(authResult['code']){
        const code = authResult["code"];
        const response = await GoogleLoginApi(`/google?code=${code}`);

        const {accessToken} = response.data.data;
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
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold">Login</h1>
          <p className="text-neutral-600">
            Enter your email below to login to your account
          </p>
        </div>
        {isError && <ErrorMessage error={signInError} />}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* email input field */}
          <div>
            <label className="block text-gray-700 font-medium mb-1 text-start">Email</label>
            <input
              autoComplete="username"
              type="email"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.email
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-300 focus:ring-blue-200"
                }`}
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600 text-start">{errors.email.message}</p>
            )}
          </div>
          {/* password input field */}
          <div>
            <label className="block text-gray-700 font-medium mb-1 text-start">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.password
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:ring-blue-200"
                  }`}
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "Password must be at least 8 characters" },
                })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeClosed className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-600 text-start">{errors.password.message}</p>
            )}
          </div>
          {/* submit button */}
          <button
            type="submit"
            disabled={isPending}
            className={`
      py-3 px-6 rounded-lg font-semibold transition-all duration-300
      bg-gradient-to-r from-teal-500 to-emerald-600 text-white hover:from-teal-600 hover:to-emerald-700
      shadow-md hover:shadow-lg
      disabled:opacity-70 disabled:cursor-not-allowed w-full mt-4`}
          >
            {isPending ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              "Create Account"
            )}
          </button>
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
