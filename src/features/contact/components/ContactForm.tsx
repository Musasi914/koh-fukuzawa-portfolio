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
        <div className="wrapper grid grid-cols-12 gap-4">
          <div className="col-span-full">
            <p>
              ご依頼のお問い合わせは下記フォームからお願いします。
              <br />
              内容を確認後、ご連絡させていただきます。
            </p>
          </div>
          <div className="col-span-6">
            <label className="flex flex-col">
              {/* <span className="after:content-['*'] after:text-accent after:ml-1">
                名前
              </span> */}
              <input
                onBlur={handleBlur}
                type="name"
                name="name"
                placeholder="Your name"
                className="w-ful bg-white/20 rounded focus:ring-2 focus:ring-indigo-200 outline-none py-1 px-3 leading-8"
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
          <div className="col-span-6">
            <label className="flex flex-col">
              {/* <span className="after:content-['*'] after:text-accent after:ml-1">
                メールアドレス
              </span> */}
              <input
                onBlur={handleBlur}
                type="email"
                name="email"
                placeholder="Your email"
                className="w-ful bg-white/20 rounded focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none py-1 px-3 leading-8"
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
          <div className="col-span-full">
            <label className="flex flex-col">
              {/* <span className="after:content-['*'] after:text-accent after:ml-1">
                メッセージ
              </span> */}
              <textarea
                name="message"
                placeholder="Your message"
                className="w-ful bg-white/20 rounded focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none py-1 px-3 leading-8"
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
          <div>
            <button type="submit" className="">
              Submit
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
