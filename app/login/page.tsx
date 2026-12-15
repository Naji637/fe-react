"use client"
import Button from "@/components/Button";
import PasswordField from "@/components/PasswordField";
import TextField from "@/components/TextField";
import { RequestLogin, useLoginMutation } from "@/hooks/useAuth";
import { useState } from "react";

export default function Page() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const login = useLoginMutation()
  const handleLogin = (payload:RequestLogin) => {
    login.mutate(payload)
  }
  return (
    <div className="flex w-full h-screen items-center justify-center">
      <div className="flex flex-col items-center justify-start bg-surface p-7 rounded-2xl border border-bg" >
      <div className="flex mb-2 flex-col">
        <TextField label="username" onChange={(value)=>setUsername(value as string)}  value={username}/>

          <PasswordField label="Password" onChange={(value) => setPassword(value as string)} value={password} />

      </div>

         <Button variant="primary"onClick={()=>  handleLogin({ username, password })} classname="flex w-full justify-center ">Login</Button>


    </div></div>

  )
}
