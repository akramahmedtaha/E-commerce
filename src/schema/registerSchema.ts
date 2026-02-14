import * as zod from "zod"

export  const schema= zod.object({
    name : zod.string().nonempty('Name is Required')
    .min(3 , 'Name lenght min 3 char').max(20 , 'Name lenght max 20 char') ,

    email:zod.email().nonempty('Email is required')
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , 'Invalid Email') ,

    password:zod.string().nonempty('Password is required')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ , 'Password at least 8 characters, contain at least one of (lowercase, uppercase, digit,  special character)')  ,

    rePassword:zod.string().nonempty('rePassword is required') ,

    phone:zod.string().nonempty('Phone is required')
    .regex(/^01[0125][0-9]{8}$/, 'Invalid Phone'),

  }).refine((data)=> data.password === data.rePassword  , {path:['rePassword'] , message:'Password and Re-password not matched'} )