import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { SignUpFormData } from "./sign-up";

export function PersonalInfo({
  register,
  errors,
}: {
  register: UseFormRegister<SignUpFormData>;
  errors: FieldErrors<SignUpFormData>;
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-gray-700 font-medium mb-1">
          Full Name
        </label>
        <input
          type="text"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.name
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:ring-blue-200"
          }`}
          placeholder="Enter your full name"
          {...register("name", {
            required: "Full name is required",
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters",
            },
          })}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-1">Email</label>
        <input
          type="email"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.email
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
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-1">
          Profile Picture
        </label>
        <div
          className={`border rounded-lg p-2 ${
            errors.avatar ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
        >
          <input
            type="file"
            className="w-full"
            accept="image/*"
            {...register("avatar", {
              required: "Profile picture is required",
            })}
          />
        </div>
        {errors.avatar && (
          <p className="mt-1 text-sm text-red-600">
            {errors.avatar.message?.toString()}
          </p>
        )}
      </div>
    </div>
  );
}
