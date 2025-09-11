"use server";

import { ContactSchema } from "../lib/validate";

type ActionState = {
  success: boolean;
  errors: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  serverError?: string;
};

export async function submitFormAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  const validationResult = ContactSchema.safeParse({
    name,
    email,
    message,
  });

  if (!validationResult.success) {
    const errors = validationResult.error.flatten().fieldErrors;
    console.log("サーバーでエラー", errors);
    return {
      success: false,
      errors: {
        name: errors.name || [],
        email: errors.email || [],
        message: errors.message || [],
      },
    };
  }

  console.log(name, email, message);

  return { success: true, errors: {} };
}
