"use client";

import { cn } from "@/lib/utils";
import { Apple, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleEmailLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        setErrorMessage(error.message || "Invalid email or password");
        return;
      }

      if (data) {
        router.push("/");
        router.refresh();
      }
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: "google" | "apple") => {
    await authClient.signIn.social({
      provider,
      callbackURL: "/",
    });
  };

  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10",
        className,
      )}
      {...props}
    >
      <div className="w-full max-w-105">
        <Card className="rounded-2xl border-border/60 shadow-xl shadow-black/5">
          <CardHeader className="space-y-2 pb-6 text-center">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <span className="text-xl font-bold">A</span>
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight">
              Welcome back
            </CardTitle>

            <CardDescription className="text-sm">
              Enter your credentials to access your account.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                type="button"
                className="h-11 gap-2"
                onClick={() => handleSocialLogin("apple")}
              >
                <Apple className="size-4" />
                Apple
              </Button>

              <Button
                variant="outline"
                type="button"
                className="h-11 gap-2"
                onClick={() => handleSocialLogin("google")}
              >
                <Globe className="size-4" />
                Google
              </Button>
            </div>

            <FieldSeparator>Or continue with email</FieldSeparator>

            <form onSubmit={handleEmailLogin}>
              <FieldGroup className="gap-4">
                <Field>
                  <FieldLabel htmlFor="email">Email address</FieldLabel>

                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    className="h-11"
                    required
                  />
                </Field>

                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password">Password</FieldLabel>

                    <a
                      href="/forgot-password"
                      className="text-xs text-muted-foreground transition-colors hover:text-primary"
                    >
                      Forgot password?
                    </a>
                  </div>

                  <Input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    className="h-11"
                    required
                  />
                </Field>

                {errorMessage && (
                  <p className="text-sm text-destructive">{errorMessage}</p>
                )}

                <Field className="pt-1">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-11 w-full font-semibold"
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </Button>

                  <FieldDescription className="pt-2 text-center">
                    Don&apos;t have an account?{" "}
                    <a
                      href="/signup"
                      className="font-semibold text-primary hover:underline"
                    >
                      Sign up
                    </a>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 px-4 text-center text-xs leading-5 text-muted-foreground">
          By continuing, you agree to our{" "}
          <a
            href="/terms"
            className="underline underline-offset-4 hover:text-primary"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="/privacy"
            className="underline underline-offset-4 hover:text-primary"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
