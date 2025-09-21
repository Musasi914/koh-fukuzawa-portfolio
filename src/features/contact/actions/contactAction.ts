"use server";

import { ContactSchema } from "../lib/validate";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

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
  const validationResult = ContactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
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

  const { name, email, message } = validationResult.data;
  console.log("メール送信データ", name, email, message);

  // Resend APIキーが設定されているかチェック
  if (!process.env.RESEND_API_KEY) {
    return {
      success: false,
      errors: {},
      serverError: "Resend APIキーが設定されていません",
    };
  }

  //　メール送信
  const result = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "fuzekou@gmail.com",
    replyTo: email,
    subject: "ポートフォリオからのお問い合わせ",
    html: generateEmailContent({ email, name, message }),
  });

  if (result.error) {
    console.log("メール送信エラー", result.error);
    return {
      success: false,
      errors: {},
      serverError: "メール送信に失敗しました",
    };
  }

  console.log("メール送信成功", result);

  return { success: true, errors: {} };
}

function generateEmailContent({
  email,
  name,
  message,
}: {
  email: string;
  name: string;
  message: string;
}) {
  return `
  <h2>ポートフォリオからのお問い合わせ</h2>
  <p>名前: ${name}</p>
  <p>メールアドレス: ${email}</p>
  <div>メッセージ: ${message}</div>
  `;
}
