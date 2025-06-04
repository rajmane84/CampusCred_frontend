import { isAxiosError } from "axios";

export default function ErrorMessage({ error }: { error: unknown }) {
  if (!error) return null;

  let message = "Something went wrong";
  console.log(error);

  if (isAxiosError(error)) {
    const res = error.response?.data;

    // Check your ApiError structure
    if (res?.message) {
      message = res.message;
    } else if (error.message) {
      message = error.message;
    }
  } else if (error instanceof Error) {
    message = error.message;
  } else if (typeof error === "string") {
    message = error;
  }

  return (
    <div className="p-4 rounded-md bg-red-100 border border-red-500 text-red-600">
      <p className="text-sm font-medium text-center">{message}</p>
    </div>
  );
}
