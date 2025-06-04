import { toast } from "react-toastify";

const HandleError = (
  error: unknown,
  fallBackError = "something went wrong",
) => {
  console.log(error);

  let message = fallBackError;

  if (typeof error === "string") {
    message = error;
  } else if (error instanceof Error) {
    message = error.message;
  } else if (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  ) {
    message = (error as any).message;
  }

  toast.error(message);
};

export default HandleError;
