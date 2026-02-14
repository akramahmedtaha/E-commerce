"use client";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { loginSchema } from "@/schema/loginSchema";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";
import router from "next/router";
import { useSearchParams } from "next/navigation";
import Link from "next/link";




export default function Login() {
  const searchParams= useSearchParams()
  const callBackUrl=searchParams.get('callback-url')
  
  const[isLoding ,setisLoding]=useState(false)
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });
  async function submitForm(values: zod.infer<typeof loginSchema>) {
    console.log(values);
    setisLoding(true)
    const responce = await signIn('credentials', {
      email: values.email,
      password: values.password,
      callbackUrl:callBackUrl ?? '/',
      redirect: false
    })
    console.log(responce);
    if (responce?.ok) {
      //home
      toast.success('success login')
      window.location.href=responce.url || ''
      // router.push(responce.url || '/');

    }else{
      toast.error('Invalid Email or Password')
    }
    setisLoding(false)
  }

  return (
    <>
      <div className="w-1/2 mx-auto p-15 mt-2 min-h-96 border-2 rounded-2xl">
        <h2 className=" font-bold underline text-2xl font-mono text-center text-green-600">
          Login
        </h2>
        <form onSubmit={form.handleSubmit(submitForm)}>
          <div className="mt-2">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    type="email"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <div className="mt-2">
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your password"
                    type="password"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <Button disabled={isLoding} type="submit" className="my-5 w-full bg-green-600">
            {isLoding? 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 animate-spin">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            :'Submit'}
          </Button>
        </form>
        <span className="my-5">
            <Link href={'/forgetPword'}>Forget Password</Link>
        </span>

        
      </div>
    </>
  );
}
