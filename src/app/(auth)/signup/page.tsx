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
import { redirect } from "next/navigation";

export default function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const handleEmailSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    const { data, error } = await authClient.signUp.email({
      name: name as string,
      email: email as string,
      password: password as string,
    });
    if (data) {
      console.log(data);
      redirect("/");
    } else {
      console.log(error);
    }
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
        <Card className="border-border/60 shadow-xl shadow-black/5 rounded-2xl">
          <CardHeader className="space-y-2 text-center pb-6">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <span className="text-xl font-bold">A</span>
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight">
              Create an account
            </CardTitle>

            <CardDescription className="text-sm">
              Welcome! Please enter your details to get started.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" type="button" className="h-11 gap-2">
                <Apple className="size-4" />
                Apple
              </Button>

              <Button variant="outline" type="button" className="h-11 gap-2">
                <Globe className="size-4" />
                Google
              </Button>
            </div>

            <FieldSeparator>Or continue with email</FieldSeparator>

            <form onSubmit={handleEmailSignup}>
              <FieldGroup className="gap-4">
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    className="h-11"
                    required
                  />
                </Field>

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
                      className="text-xs text-muted-foreground hover:text-primary transition-colors"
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

                <Field className="pt-1">
                  <Button type="submit" className="h-11 w-full font-semibold">
                    Create account
                  </Button>

                  <FieldDescription className="text-center pt-2">
                    Already have an account?{" "}
                    <a
                      href="/login"
                      className="font-semibold text-primary hover:underline"
                    >
                      Log in
                    </a>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 px-4 text-center text-xs leading-5 text-muted-foreground">
          By creating an account, you agree to our{" "}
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
