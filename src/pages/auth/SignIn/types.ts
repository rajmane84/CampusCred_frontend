import { z } from "zod";
import type { signInSchema } from "../../../utils/schemas";

export interface SignInResponseData {
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      username: string;
      avatar: string;
      city: string;
      coverImage: string;
      applicantType: string;
    };
  };
}

export interface GoogleSignInResponseData {
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      username: string;
      avatar: string;
      city: string;
      coverImage: string;
      applicantType: string;
    };
  };
}

export type SignInFormData = z.infer<typeof signInSchema>;
