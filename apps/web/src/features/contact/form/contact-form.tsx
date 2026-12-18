"use client";

import { useActionState } from "react";

import { MESSAGE_LIMITS } from "@/features/contact/form/message-limits";
import type { SendMessageState } from "@/features/contact/form/message-schema";
import { sendMessage } from "@/features/contact/form/send-message";
import { Button } from "@/shared/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";

const INITIAL_STATE: SendMessageState = { status: "idle" };

export function ContactForm({ email }: Readonly<{ email: string }>) {
  const [state, formAction, pending] = useActionState(
    sendMessage,
    INITIAL_STATE,
  );
  const values = "values" in state ? state.values : undefined;
  const errors = state.status === "invalid" ? state.errors : undefined;

  return (
    <form action={formAction} noValidate className="max-w-xl">
      <FieldGroup>
        <Field data-invalid={Boolean(errors?.name)}>
          <FieldLabel htmlFor="contact-name">Name</FieldLabel>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={MESSAGE_LIMITS.nameMax}
            defaultValue={values?.name}
            aria-invalid={Boolean(errors?.name)}
          />
          <FieldError>{errors?.name?.[0]}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors?.email)}>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values?.email}
            aria-invalid={Boolean(errors?.email)}
          />
          <FieldError>{errors?.email?.[0]}</FieldError>
        </Field>
        <Field data-invalid={Boolean(errors?.message)}>
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <Textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            maxLength={MESSAGE_LIMITS.messageMax}
            defaultValue={values?.message}
            aria-invalid={Boolean(errors?.message)}
          />
          <FieldError>{errors?.message?.[0]}</FieldError>
        </Field>
        <FieldDescription>
          Your name, email and message go to my inbox through Resend, an email
          delivery service. This site does not store them.
        </FieldDescription>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={pending}>
            {pending ? "Sending..." : "Send message"}
          </Button>
          <p role="status" className="text-sm">
            <SendStatus status={state.status} email={email} />
          </p>
        </div>
      </FieldGroup>
    </form>
  );
}

function SendStatus({
  status,
  email,
}: Readonly<{ status: SendMessageState["status"]; email: string }>) {
  if (status === "sent") {
    return "Thanks, your message was sent.";
  }
  if (status === "failed") {
    return (
      <>
        Your message could not be sent. Please email me at{" "}
        <a href={`mailto:${email}`} className="underline underline-offset-4">
          {email}
        </a>
        .
      </>
    );
  }
  return null;
}
