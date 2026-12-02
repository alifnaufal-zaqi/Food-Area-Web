"use client";

import { FieldInput } from "@/components/commons/field-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { INITIAL_REGISTER_FORM, INITIAL_STATE_REGISTER_FORM } from "@/constants/auth-constant";
import { RegisterForm, registerFormSchema } from "@/validations/auth-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { startTransition, useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { register } from "../../actions";
import { toast } from "@/components/ui/toast";
import { Loader2 } from "lucide-react";

export function Register() {
  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: INITIAL_REGISTER_FORM,
  });

  const [registerState, registerAction, registerPending] = useActionState(register, INITIAL_STATE_REGISTER_FORM);

  const handleRegister = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));

    startTransition(() => registerAction(formData));
  });

  useEffect(() => {
    if (registerState.status === "error") {
      toast.add({
        type: "error",
        title: "Gagal mendaftarkan pengguna",
        description: registerState.errors?._form?.[0],
      });
    } else if (registerState.status === "success") {
      toast.add({
        type: "success",
        title: "Berhasil mendaftarkan pengguna",
        description: `Selamat datang Pengguna baru, selamat menikmati hidangan!`,
      });
    }
  }, [registerState]);

  return (
    <Card className="w-full lg:max-w-md">
      <CardHeader className="text-center">
        <Image src="/logo-transparent.svg" alt="Logo" width={200} height={200} className="mx-auto mb-4" />
        <CardTitle>Selamat datang</CardTitle>
        <CardDescription>Silahkan masukan beberapa informasi dibawah untuk mendaftar akun anda</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleRegister} id="register-form">
          <FieldGroup>
            <FieldInput form={form} name="firstName" htmlFor="firstname" id="firstname" label="Nama Depan" placeholder="John" type="text" />
            <FieldInput form={form} name="lastName" htmlFor="lastname" id="lastname" label="Nama Belakang" placeholder="Doe" type="text" />
            <FieldInput form={form} name="email" htmlFor="email" id="email" label="Email" placeholder="johndoe@mail.com" type="email" />
            <FieldInput form={form} name="password" htmlFor="password" id="password" label="Password" placeholder="*****" type="password" />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button className="w-full" type="submit" form="register-form">
          {registerPending ? <Loader2 className="animate-spin" /> : "Register"}
        </Button>
        <span className="text-muted-foreground">
          Sudah punya akun?{" "}
          <Link href={"/auth/login"} className="text-blue-600">
            Login
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
