import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema } from "../../../utils/schemas";
import { z } from "zod";
import { SignUpApi } from "../../../utils/axiosInstances";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import OtpField from "../OtpField";
import { PersonalInfo } from "./PersonalInfo";
import { ApplicantType } from "./ApplicantType";
import { AccountInfo } from "./AccountInfo";
import ErrorMessage from "../../../components/ErrorMessage";
import { Link } from "react-router-dom";

export type SignUpFormData = z.infer<typeof signUpSchema>;

function SignUp() {
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  const queryClient = useQueryClient();

  useEffect(() => {
    // create a route in backend which returns all the city names (mongo aggregation is required)
    // do this fetching using tanstack query
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      avatar: "",
      username: "",
      password: "",
      applicantType: undefined,
      city: "",
    },
  });

  async function handleSignUp(formData: FormData): Promise<void> {
    const response = await SignUpApi.post(
      "/api/v1/users/initiate-signup",
      formData,
      { withCredentials: true },
    );
    console.log(response);
    setShowOtpInput(true);
    setIsSuccess(true);
  }

  const {
    mutate,
    isError,
    isPending,
    error: signupError,
  } = useMutation({
    mutationFn: handleSignUp,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["signup"],
        exact: true,
      });
    },
  });

  const onSubmit = (data: SignUpFormData): void => {
    const formDataToSend = new FormData();

    formDataToSend.append("name", data.name);
    formDataToSend.append("email", data.email);
    formDataToSend.append("password", data.password);
    formDataToSend.append("city", data.city);
    formDataToSend.append("applicantType", data.applicantType);
    formDataToSend.append("username", data.username);
    formDataToSend.append("avatar", data.avatar[0]);

    mutate(formDataToSend);
  };

  if (isSuccess && !showOtpInput) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-2">Signup Initiated!</h2>
          <p className="text-gray-600 mb-4">
            Please check your email for the OTP
          </p>
          <button
            onClick={() => {
              setShowOtpInput(true);
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Enter OTP
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      {!showOtpInput ? (
        <div className="bg-white p-6 rounded-2xl shadow-md max-w-3xl w-full">
          <div className="flex flex-col items-center p-4">
            <h1 className="text-4xl font-bold text-blue-700">CampusCred</h1>
            <p className="text-gray-600 mt-2 text-center">
              Create your account to explore college reviews
            </p>
          </div>

          {/* Error */}
          {isError ? <ErrorMessage error={signupError} /> : ""}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4"
          >
            <PersonalInfo register={register} errors={errors} />
            <AccountInfo
              register={register}
              errors={errors}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            />
            <ApplicantType register={register} errors={errors} />
            <div className="col-span-1 md:col-span-2 flex justify-center gap-4">
              <div className="flex gap-4 w-full">
                <button
                  type="button"
                  onClick={() => {
                    reset();
                  }}
                  disabled={isPending}
                  className={`
      flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300
      bg-gray-100 text-gray-700 hover:bg-gray-200
      border border-gray-300
      disabled:opacity-50 disabled:cursor-not-allowed
      flex items-center justify-center
    `}
                >
                  Reset Form
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className={`
      flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300
      bg-gradient-to-r from-teal-500 to-emerald-600 text-white hover:from-teal-600 hover:to-emerald-700
      shadow-md hover:shadow-lg
      disabled:opacity-70 disabled:cursor-not-allowed
      flex items-center justify-center
    `}
                >
                  {isPending ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </div>
            </div>
          </form>

          <div className="text-center text-sm text-neutral-600">
            Already have an account?{" "}
            <Link
              to="/sign-in"
              className="text-blue-500 hover:text-blue-600 hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      ) : (
        <OtpField />
      )}
    </div>
  );
}

export default SignUp;
