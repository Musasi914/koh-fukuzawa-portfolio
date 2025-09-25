"use client";

import { submitFormAction } from "../actions/contactAction";
import { useActionState, useState } from "react";
import { ContactSchema } from "../lib/validate";
import z from "zod";

export default function ContactForm() {
  const [state, formAction] = useActionState(submitFormAction, {
    success: false,
    errors: {},
  });

  const [clientErrors, setClientErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    try {
      if (name === "name") {
        ContactSchema.pick({ name: true }).parse({
          name: value,
        });
      } else if (name === "email") {
        ContactSchema.pick({ email: true }).parse({
          email: value,
        });
      } else if (name === "message") {
        ContactSchema.pick({ message: true }).parse({
          message: value,
        });
      }
      setClientErrors((prev) => ({ ...prev, [name]: "" }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessage = error.issues[0].message;
        setClientErrors((prev) => ({
          ...prev,
          [name]: errorMessage,
        }));
      }
    }
  };

  return (
    <form action={formAction}>
      <div>
        <div className="grid grid-cols-12 gap-4">
          <div className={`col-span-6 ${state.success ? "opacity-50" : ""}`}>
            <label className="flex flex-col">
              <span className="ml-2">
                名前<span className="text-accent">（必須）</span>
              </span>
              <input
                onBlur={handleBlur}
                type="name"
                name="name"
                placeholder="例: 山田 太郎"
                required
                disabled={state.success}
                className={`bg-foreground/20 rounded-lg px-6 py-4 ${
                  state.success ? "cursor-not-allowed" : ""
                }`}
              />
              {state.errors.name &&
                state.errors.name.map((error) => (
                  <p key={error} className="text-accent text-xs mt-1">
                    {error}
                  </p>
                ))}
              {clientErrors.name && (
                <p className="text-accent text-xs mt-1">{clientErrors.name}</p>
              )}
            </label>
          </div>
          <div className={`col-span-6 ${state.success ? "opacity-50" : ""}`}>
            <label className="flex flex-col">
              <span className="ml-2">
                メールアドレス<span className="text-accent">（必須）</span>
              </span>
              <input
                onBlur={handleBlur}
                type="email"
                name="email"
                placeholder="例: taro.yamada@example.com"
                required
                disabled={state.success}
                className={`bg-foreground/20 rounded-lg px-6 py-4 ${
                  state.success ? "cursor-not-allowed" : ""
                }`}
              />
              {state.errors.email &&
                state.errors.email.map((error) => (
                  <p key={error} className="text-accent text-xs mt-1">
                    {error}
                  </p>
                ))}
              {clientErrors.email && (
                <p className="text-accent text-xs mt-1">{clientErrors.email}</p>
              )}
            </label>
          </div>
          <div className={`col-span-full ${state.success ? "opacity-50" : ""}`}>
            <label className="flex flex-col">
              <span className="ml-2">
                メッセージ<span className="text-accent">（必須）</span>
              </span>
              <textarea
                name="message"
                required
                disabled={state.success}
                placeholder="ご依頼、ご相談内容をご記入ください。(1000文字以内)"
                className={`min-h-32 bg-foreground/20 rounded-lg px-6 py-4 resize-none ${
                  state.success ? "cursor-not-allowed" : ""
                }`}
                onBlur={handleBlur}
              />
              {state.errors.message &&
                state.errors.message.map((error) => (
                  <p key={error} className="text-accent text-xs mt-1">
                    {error}
                  </p>
                ))}
              {clientErrors.message && (
                <p className="text-accent text-xs mt-1">
                  {clientErrors.message}
                </p>
              )}
            </label>
          </div>
          <div className="col-span-full">
            <button
              type="submit"
              className="border-4 border-accent px-6 py-4 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={
                Boolean(clientErrors.name) ||
                Boolean(clientErrors.email) ||
                Boolean(clientErrors.message) ||
                state.success
              }
            >
              {state.success ? "送信済み" : "送信"}
            </button>
          </div>
          {state.success && (
            <p className="col-span-full text-center text-accent mt-2">
              メッセージを送信しました！確認いたしますので、しばらくお待ちください。
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
