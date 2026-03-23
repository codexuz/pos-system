"use client";

import { useActionState } from "react";
import { registerAction } from "@/app/actions/auth";
import {
  FormItem,
  Input,
  Button,
  FormLayoutGroup,
  Div,
  Title,
  Text,
  Flex,
  Link,
  Select,
} from "@vkontakte/vkui";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, null);

  return (
    <Flex direction="column" align="center" justify="center" style={{ minHeight: "100vh", padding: 16 }}>
      <Div style={{ width: "100%", maxWidth: 400 }}>
        <Title level="1" style={{ textAlign: "center", marginBottom: 24 }}>
          POS System
        </Title>
        <Title level="3" style={{ textAlign: "center", marginBottom: 16 }}>
          Create a new account
        </Title>

        {state?.error && (
          <Div style={{ color: "var(--vkui--color_text_negative)", textAlign: "center" }}>
            <Text>
              {state.error === "passwordMismatch"
                ? "Passwords do not match"
                : state.error === "registerError"
                  ? "Registration failed. Try again."
                  : state.error}
            </Text>
          </Div>
        )}

        <form action={formAction}>
          <FormLayoutGroup>
            <FormItem top="Full name">
              <Input
                name="fullName"
                placeholder="John Doe"
                required
              />
            </FormItem>
            <FormItem top="Phone number">
              <Input
                name="phone"
                type="tel"
                placeholder="+998 90 123 45 67"
                required
              />
            </FormItem>
            <FormItem top="Store name">
              <Input
                name="storeName"
                placeholder="My Carpet Store"
                required
              />
            </FormItem>
            <FormItem top="Language">
              <Select
                name="language"
                defaultValue="en"
                options={[
                  { label: "English", value: "en" },
                  { label: "Русский", value: "ru" },
                  { label: "O'zbek", value: "uz" },
                ]}
              />
            </FormItem>
            <FormItem top="Password">
              <Input
                name="password"
                type="password"
                placeholder="Create password"
                required
              />
            </FormItem>
            <FormItem top="Confirm password">
              <Input
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                required
              />
            </FormItem>
            <FormItem>
              <Button
                size="l"
                stretched
                type="submit"
                loading={pending}
              >
                Register
              </Button>
            </FormItem>
          </FormLayoutGroup>
        </form>

        <Div style={{ textAlign: "center" }}>
          <Text>
            Already have an account?{" "}
            <Link href="/login">Login</Link>
          </Text>
        </Div>
      </Div>
    </Flex>
  );
}
