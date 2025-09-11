import z from "zod";

export const ContactSchema = z.object({
  name: z
    .string()
    .min(2, "名前は2文字以上で入力してください")
    .max(20, "名前は20文字以内で入力してください"),
  email: z
    .string()
    .min(1, "メールアドレスは必須です")
    .email("無効なメールアドレス形式です"),
  message: z
    .string()
    .min(1, "メッセージは必須です")
    .max(1000, "メッセージは1000文字以内で入力してください"),
});

export type ContactSchemaType = z.infer<typeof ContactSchema>;
