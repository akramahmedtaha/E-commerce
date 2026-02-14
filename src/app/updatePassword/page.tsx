'use client'
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from '@/components/ui/button';
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "@/schema/registerSchema";
import * as zod from 'zod'
import toast from "react-hot-toast";
import { useRouter } from 'next/navigation';
import { getAccessToken } from '@/schema/access-token';
import { useQuery } from "@tanstack/react-query";



export default function UpdatePassword() {


  const router = useRouter()
  const form= useForm({
    defaultValues:{
      currentPassword:'',
      password:'',
      rePassword:'',
      phone:''
    },
    resolver:zodResolver(schema),
    mode:'onBlur'
  })
  async function submitForm(values : zod.infer<typeof schema>) {
    const {
        data: updatePassword, isLoading, error,isError,} = useQuery({
        queryKey: ["get-updatepw"],
        queryFn: async () => {
          const resp = await fetch("/api/updatepw");
          const payload = await resp.json();
          return payload;
        },
      });
    console.log(updatePassword);

    // const token= await getAccessToken()
    //     if (!token) {
    //         throw new Error ('unauthorized...')
    //     }
    // const response = await fetch(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`,{
    //   method:'PUT',
    //   headers:{
    //     token:token,
    //     'content-type':'application/json'
    //   },
    //   body:JSON.stringify(values)
    // })
    // const payload = await response.json()
    // console.log(payload);
    
    // if(payload.message === 'success'){
    //   toast.success('Registration successful')
    //   router.push('/login')
    // }else{
    //   toast.error(payload.message || 'Registration failed')
    // }
  }

  return (
    <>
      <div className="w-1/2 mx-auto p-5 mt-2 min-h-96 border-2 rounded-2xl">
      <h2 className=" font-bold underline text-2xl font-mono text-center text-green-600">Update Password</h2>
        <form onSubmit={form.handleSubmit(submitForm)}>
          <div className="mt-2">
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Current Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter current Password"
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
          <div className="mt-2">
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Repassword:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Re-enter your password"
                    type="password"
                    autoComplete="on"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          
           <Button type="submit" className="my-5 w-full bg-green-600">Submit</Button>
        </form>

      </div>
    </>
  );
}
