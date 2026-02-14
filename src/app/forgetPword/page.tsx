'use client'
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from '@/components/ui/button';
import toast from "react-hot-toast";
import { useRouter } from 'next/navigation';


export default function ForgetPassword() {
  const router = useRouter()
  const form= useForm({
    defaultValues:{
      email:'',
    },
   
  })
  async function submitForm(values:{email:string}) {
    console.log(values);
    //call api
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,{
      method:'POST',
      headers:{
        
      },
      body:JSON.stringify(values)
    })
    const payload = await response.json()
    console.log(payload);
    
    if(payload.message === 'success'){
      toast.success('payload.message')
      router.push('/verifyCode')
    }else{
      toast.error(payload.message)
    }
  
  }


  return (
    <>
      <div className="w-1/2 mx-auto p-5 mt-2 min-h-96 border-2 rounded-2xl">
      <h2 className=" font-bold underline text-2xl font-mono text-center text-green-600">Forget Password</h2>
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
