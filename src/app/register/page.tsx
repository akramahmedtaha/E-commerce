'use client'
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from '@/components/ui/button';
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "@/schema/registerSchema";
import * as zod from 'zod'
import { type } from './../../../node_modules/embla-carousel-autoplay/cjs/components/Autoplay.d';
import toast from "react-hot-toast";
import { useRouter } from 'next/navigation';


export default function Register() {
  const router = useRouter()
  const form= useForm({
    defaultValues:{
      name:'',
      email:'',
      password:'',
      rePassword:'',
      phone:''
    },
    resolver:zodResolver(schema),
    mode:'onBlur'
  })
  async function submitForm(values : zod.infer<typeof schema>) {
    console.log(values);
    //call api
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`,{
      method:'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify(values)
    })
    const payload = await response.json()
    console.log(payload);
    
    if(payload.message === 'success'){
      toast.success('Registration successful')
      router.push('/login')
    }else{
      toast.error(payload.message || 'Registration failed')
    }
    

  }


  return (
    <>
      <div className="w-1/2 mx-auto p-5 mt-2 min-h-96 border-2 rounded-2xl">
      <h2 className=" font-bold underline text-2xl font-mono text-center text-green-600">Registration</h2>
        <form onSubmit={form.handleSubmit(submitForm)}>
          <div className="mt-2">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Name:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your name"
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
          <div className="mt-2">
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Phone:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your phone"
                    type="Phone"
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
