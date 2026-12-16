"use client"
import Button from "@/components/Button";
import PasswordField from "@/components/PasswordField";
import TextField from "@/components/TextField";
import { useLoginMutation } from "@/hooks/useAuth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";


export default function Page() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [messageError,setMessageError]=useState<string|null>(null)

  const login= useLoginMutation()
  const router=useRouter()
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    login.mutate({username,password}, {
      onSuccess: () => {
        router.replace("/")
        router.refresh()
      },
      onError: (error) => {
        if (axios.isAxiosError(error)) {
          setMessageError(error.response?.data?.error)
        }
      }
    })
  }
  return (
    <div className="flex w-full h-screen items-center justify-center">
      <form onSubmit={handleLogin} className="flex flex-col items-center justify-start bg-surface p-7 rounded-2xl border border-bg" >
      <div className="flex mb-2 flex-col">
        <TextField label="username" onChange={(value)=>setUsername(value as string)}  value={username}/>
          <PasswordField label="Password" onChange={(value) => setPassword(value as string)} value={password} />
        </div>
        {messageError && (
          <p className="text-red-800 mt-2 text-xs">{messageError}</p>
        )}
        <Button disabled={login.isPending} variant="primary"
          classname="flex w-full justify-center">{login.isPending ? "Loading..." : "Login"}</Button>
      </form>
    </div>

  )
}
