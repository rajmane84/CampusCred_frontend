import { Loader2 } from "lucide-react";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import type { UseFormRegister, FieldErrors } from "react-hook-form"
import type { SignInFormData } from "./sign-in";

interface PersonalInfoProps {
    register: UseFormRegister<SignInFormData>,
    errors: FieldErrors<SignInFormData>,
    isPending: boolean
}

const PersonalInfo = ({register, errors, isPending}: PersonalInfoProps) => {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="space-y-4">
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
                className={`py-3 px-6 rounded-lg font-semibold transition-all duration-300
            bg-gradient-to-r from-teal-500 to-emerald-600 text-white hover:from-teal-600 hover:to-emerald-700
            shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed w-full mt-4`}>
                {isPending ? (
                    <>
                        <Loader2 className="animate-spin mr-2 h-5 w-5" />
                        Processing...
                    </>
                ) : (
                    "Create Account"
                )}
            </button>
        </div>
    )
}

export default PersonalInfo
