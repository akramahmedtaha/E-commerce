import NextAuth, {DefaultSession, User} from "next-auth"
import { UserResponce } from "./authInterface"
import { JWT } from "next-auth/jwt"




declare module "next-auth" {
   /**  Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context*/
  interface User {
    user: UserResponce, 
    token: string
  }
  interface Session {
    user: UserResponce,
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT extends User {
    /** OpenID ID Token */
    // idToken?: string
    
  }
}