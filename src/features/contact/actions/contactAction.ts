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
    return {
      success: false,
      errors: {},
      serverError: "メール送信に失敗しました",
    };
  }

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
  // HTMLエスケープ処理（XSS対策）
  const escapeHtml = (text: string) => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  // 改行を<br>タグに変換
  const formattedMessage = escapeHtml(message).replace(/\n/g, "<br>");

  return `
  <h2>ポートフォリオからのお問い合わせ</h2>
  <p>名前: ${escapeHtml(name)}</p>
  <p>メールアドレス: ${escapeHtml(email)}</p>
  <div>メッセージ: ${formattedMessage}</div>
  `;
}
