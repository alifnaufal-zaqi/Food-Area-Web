"use client";

import { FieldInput } from "@/components/commons/field-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { FieldGroup } from "@/components/ui/field";
import Image from "next/image";
import Link from "next/link";
import { LoginForm, loginFormSchema } from "@/validations/auth-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect } from "react";
import { login } from "../../actions";
import { INITIAL_LOGIN_FORM, INITIAL_STATE_LOGIN_FORM } from "@/constants/auth-constant";
import { toast } from "@/components/ui/toast";
import { Loader2 } from "lucide-react";

export function Login() {
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: INITIAL_LOGIN_FORM,
  });

  const [loginState, loginAction, loginPending] = useActionState(login, INITIAL_STATE_LOGIN_FORM);

  const handleLogin = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    startTransition(() => loginAction(formData));
  });

  useEffect(() => {
    if (loginState.status === "error") {
      toast.add({
        type: "error",
        title: "Gagal login",
        description: loginState.errors?._form?.[0],
      });

      startTransition(() => loginAction(null));
    }
  }, [loginState]);

  return (
    <Card className="w-full lg:max-w-md">
      <CardHeader className="text-center">
        <Image src="/logo-transparent.svg" alt="Logo" width={200} height={200} className="mx-auto mb-4" />
        <CardTitle>Selamat datang kembali</CardTitle>
        <CardDescription>Silahkan masukan email dan password untuk login ke akun anda</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} id="login-form">
          <FieldGroup>
            <FieldInput form={form} name="email" htmlFor="email" id="email" label="Email" placeholder="johndoe@mail.com" type="email" />
            <FieldInput form={form} name="password" htmlFor="password" id="password" label="Password" placeholder="*****" type="password" />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button className="w-full" type="submit" form="login-form" disabled={loginPending}>
          {loginPending ? <Loader2 className="animate-spin" /> : "Login"}
        </Button>
        <span className="text-muted-foreground">
          Belum punya akun?{" "}
          <Link href={"/auth/register"} className="text-blue-600">
            Daftar
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
