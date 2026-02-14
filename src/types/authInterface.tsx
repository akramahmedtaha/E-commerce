
export interface successLogin {
message: string
user: UserResponce
token: string
}

export interface failedLogin {
statusMsg: string
message: string
}

export interface UserResponce {
name: string
email: string
role: string
}