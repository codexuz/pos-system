"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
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
} from "@vkontakte/vkui";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <Flex direction="column" align="center" justify="center" style={{ minHeight: "100vh", padding: 16 }}>
      <Div style={{ width: "100%", maxWidth: 400 }}>
        <Title level="1" style={{ textAlign: "center", marginBottom: 24 }}>
          POS System
        </Title>
        <Title level="3" style={{ textAlign: "center", marginBottom: 16 }}>
          Sign in to your account
        </Title>

        {state?.error && (
          <Div style={{ color: "var(--vkui--color_text_negative)", textAlign: "center" }}>
            <Text>{state.error === "loginError" ? "Invalid phone or password" : state.error}</Text>
          </Div>
        )}

        <form action={formAction}>
          <FormLayoutGroup>
            <FormItem top="Phone number">
              <Input
                name="phone"
                type="tel"
                placeholder="+998 90 123 45 67"
                required
              />
            </FormItem>
            <FormItem top="Password">
              <Input
                name="password"
                type="password"
                placeholder="Enter password"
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
                Login
              </Button>
            </FormItem>
          </FormLayoutGroup>
        </form>

        <Div style={{ textAlign: "center" }}>
          <Text>
            Don&apos;t have an account?{" "}
            <Link href="/register">Register</Link>
          </Text>
        </Div>
      </Div>
    </Flex>
  );
}
