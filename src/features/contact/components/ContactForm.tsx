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
    <form className="wrapper" action={formAction}>
      <div>
        <div className="grid grid-cols-12 gap-16 md:gap-4">
          <div
            className={`col-span-full md:col-span-6 ${
              state.success ? "opacity-50" : ""
            }`}
          >
            <label className="flex flex-col">
              <span
                className="md:w-1/3 md:min-w-[7.5rem] md:max-w-[10rem] mx-2 text-sub md:text-foreground flex justify-between items-center"
                id="name-label"
              >
                お名前
                <span className="bg-accent-dark rounded-sm px-4 py-2 md:py-[4px] text-xs md:text-[0.7rem] grid place-items-center mb-2 md:mb-1">
                  必須
                </span>
              </span>
              <input
                onBlur={handleBlur}
                type="text"
                name="name"
                placeholder="例: 山田 太郎"
                autoComplete="name"
                aria-labelledby="name-label"
                aria-describedby="name-error"
                aria-invalid={
                  !!state.errors.name?.length || clientErrors.name !== ""
                    ? "true"
                    : "false"
                }
                disabled={state.success}
                className={`bg-foreground/20 rounded-lg p-12 md:px-6 md:py-4 ${
                  state.success ? "cursor-not-allowed" : ""
                }`}
                required
              />
              <span
                id="name-error"
                className="flex flex-col text-accent text-xs mt-1"
                aria-live="polite"
              >
                {state.errors.name &&
                  state.errors.name.map((error) => (
                    <span key={error}>{error}</span>
                  ))}
                {clientErrors.name && <span>{clientErrors.name}</span>}
              </span>
            </label>
          </div>
          <div
            className={`col-span-full md:col-span-6 ${
              state.success ? "opacity-50" : ""
            }`}
          >
            <label className="flex flex-col">
              <span
                className="mx-2 text-sub md:text-foreground flex justify-between md:justify-start items-center [gap:clamp(0.65rem,-0.5429rem+2.381vw,1.6rem)]"
                id="email-label"
              >
                メールアドレス
                <span className="bg-accent-dark rounded-sm px-4 py-2 md:py-[4px] text-xs md:text-[0.7rem] grid place-items-center mb-2 md:mb-1">
                  必須
                </span>
              </span>
              <input
                onBlur={handleBlur}
                type="email"
                name="email"
                placeholder="例: taro.yamada@example.com"
                autoComplete="email"
                aria-labelledby="email-label"
                aria-describedby="email-error"
                aria-invalid={
                  !!state.errors.email?.length || clientErrors.email !== ""
                }
                disabled={state.success}
                className={`bg-foreground/20 rounded-lg p-12 md:px-6 md:py-4 ${
                  state.success ? "cursor-not-allowed" : ""
                }`}
                required
              />
              <span
                id="email-error"
                className="flex flex-col text-accent text-xs mt-1"
                aria-live="polite"
              >
                {state.errors.email &&
                  state.errors.email.map((error) => (
                    <span key={error}>{error}</span>
                  ))}
                {clientErrors.email && <span>{clientErrors.email}</span>}
              </span>
            </label>
          </div>
          <div className={`col-span-full ${state.success ? "opacity-50" : ""}`}>
            <label className="flex flex-col">
              <span
                className="md:w-1/6 md:min-w-[7.5rem] md:max-w-[10rem] mx-2 text-sub md:text-foreground flex justify-between items-center"
                id="message-label"
              >
                メッセージ
                <span className="bg-accent-dark rounded-sm px-4 py-2 md:py-[4px] text-xs md:text-[0.7rem] grid place-items-center mb-2 md:mb-1">
                  必須
                </span>
              </span>
              <textarea
                autoComplete="message"
                aria-labelledby="message-label"
                aria-describedby="message-error"
                aria-invalid={
                  !!state.errors.message?.length || clientErrors.message !== ""
                }
                name="message"
                disabled={state.success}
                placeholder="ご依頼、ご相談内容をご記入ください。(1000文字以内)"
                className={`min-h-80 md:min-h-32 bg-foreground/20 rounded-lg p-12 md:px-6 md:py-4 resize-none ${
                  state.success ? "cursor-not-allowed" : ""
                }`}
                onBlur={handleBlur}
                required
              />
              <span
                id="message-error"
                className="flex flex-col text-accent text-xs mt-1"
                aria-live="polite"
              >
                {state.errors.message &&
                  state.errors.message.map((error) => (
                    <span key={error}>{error}</span>
                  ))}
                {clientErrors.message && <span>{clientErrors.message}</span>}
              </span>
            </label>
          </div>
          <div className="col-span-full md:col-span-6 md:col-start-4 mt-4 md:mt-2">
            <button
              type="submit"
              className="text-white hover:text-sub bg-[#c74e16] hover:bg-accent-dark transition-colors px-8 py-12 md:py-4 w-full rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
              メッセージを送信しました！確認次第ご連絡いたしますので、しばらくお待ちください。
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
