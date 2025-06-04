import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { SignUpFormData } from "./sign-up";

export function ApplicantType({
  register,
  errors
}: {
  register: UseFormRegister<SignUpFormData>;
  errors: FieldErrors<SignUpFormData>;
}) {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-1">
        Applicant Type
        {errors.applicantType && (
          <span className="ml-2 text-red-600 text-sm font-normal">
            Applicant Type is Required
          </span>
        )}
      </label>
      
      <div className={`space-x-4 p-3 rounded-lg flex`}>
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="radio"
            value="admission seeker"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
            {...register("applicantType", { 
              required: "Please select an applicant type" 
            })}
          />
          <span className="text-gray-700">Admission Seeker</span>
        </label>
        
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="radio"
            value="reviewer"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
            {...register("applicantType")}
          />
          <span className="text-gray-700">Reviewer</span>
        </label>
      </div>
    </div>
  );
}