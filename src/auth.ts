import NextAuth, { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { failedLogin, successLogin } from "./types/authInterface";
import { JWT } from "next-auth/jwt"



export const authOptions: NextAuthOptions = {
    pages: {
        signIn:'/login',
    },
  // Configure one or more authentication providers
  providers:[
    Credentials({
        name:'credentials',
        credentials:{
            email:{},
            password: {},
        },
        authorize:async (credentials)=>{
                // call api
            const response = await fetch (`${process.env.API}/auth/signin`, {
                method:'POST',
                body : JSON.stringify ({
                    email: credentials?.email,
                    password: credentials?.password
                }),
                headers:{
                    'Content-type': 'application/json'
                }
            })
            const payload: successLogin | failedLogin = await response.json()
            console.log(payload);

            // return psyload
            if ('token' in payload) {
                return{
                    id:payload.user.email,
                    user:payload.user,
                    token:payload.token
                }
            } else{
                throw new Error(payload.message)
            }
        }
    }) 
  ],
  callbacks: {
    jwt:({token, user})=>{
        if (user) {
        token.user=user.user
        token.token =user.token
        }
        return token
    },
    session: ({session , token})=>{
        session.user=token.user
        return session
    }
  }
}


export default NextAuth(authOptions)