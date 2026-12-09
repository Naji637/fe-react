"use client"

import { RequestCreateOfficer, RequestUpdateOfficerName, RequestUpdateOfficerPassword, ResponseOfficer } from "@/hooks/useOfficer"
import TextField from "./TextField"
import Button from "./Button"
import { useState } from "react"
import PasswordField from "./PasswordField"

interface ModalOfficerProps{
  onClose: () => void
  isSubmitting: boolean
  onSubmitCreateOfficer: (payload: RequestCreateOfficer) => void
  onSubmitUpdateName: (payload: RequestUpdateOfficerName) => void
  onSubmitUpdatePass: (payload: RequestUpdateOfficerPassword) => void
  triggerCreateOfficer: null | undefined
  triggerUpdateName: ResponseOfficer | undefined
  triggerUpdatePass:ResponseOfficer|undefined
}

export default function ModalOfficer({ isSubmitting, onClose, onSubmitCreateOfficer, onSubmitUpdateName, onSubmitUpdatePass, triggerCreateOfficer,triggerUpdateName,triggerUpdatePass }: ModalOfficerProps) {
  const [name, setName] = useState(triggerUpdateName ? triggerUpdateName.name : "")
  const [username, setUsername] = useState(triggerUpdateName ? triggerUpdateName.username : "")
  const [password, setPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword,setConfirmPassword]=useState("")
  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault()
    if (triggerCreateOfficer !== undefined) {
      onSubmitCreateOfficer({
        name: name,
        username: username,
        password: password
      })
    } else if (triggerUpdateName !== undefined) {
      onSubmitUpdateName({
        name: name,
        username:username
      })
    } else {
      if (newPassword === confirmPassword) {
        onSubmitUpdatePass({
          old_password: password,
          new_password:newPassword
        })
      } else {
        alert("Password tidak sama!")
      }
      }


  }
  return (
    <div>
      {triggerCreateOfficer!==undefined && (<div className="p-5">
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black/40 ">
          <div className="bg-white p-5 rounded-[8px] min-w-75 ">
            <button onClick={() => onClose()}>X</button>
            <div className="gap-7 px-8 py-5">
              <form className="flex flex-col gap-7 " onSubmit={handleSubmit}>
                <TextField
                  value={name}
                  onChange={(value) => setName(value as string)}
                  label="Name"
                />
                <TextField
                  value={username}
                  onChange={(value) => setUsername(value as string)}
                  label="Username"
                />
                <TextField
                  value={password}
                  onChange={(value) => setPassword(value as string)}
                  label="Password"
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmitting} variant="primary">
                    {isSubmitting ? "Saving..." : "Save"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>)}

      {triggerUpdateName !== undefined && (
        <div className="p-5">
          <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black/40 ">
            <div className="bg-white p-5 rounded-[8px] min-w-75 ">
              <button onClick={() => onClose()}>X</button>
              <div className="gap-7 px-8 py-5">
                <form className="flex flex-col gap-7 " onSubmit={handleSubmit}>
                  <TextField
                    value={name}
                    onChange={(value) => setName(value as string)}
                    label="Name"
                  />
                  <TextField
                    value={username}
                    onChange={(value) => setUsername(value as string)}
                    label="Username"
                  />

                  <div className="flex justify-end">
                    <Button type="submit" disabled={isSubmitting} variant="primary">
                      {isSubmitting ? "Saving..." : "Save"}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {triggerUpdatePass!==undefined &&(<div className="p-5">
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black/40 ">
          <div className="bg-white p-5 rounded-[8px] min-w-75 ">
            <button onClick={() => onClose()}>X</button>
            <div className="gap-7 px-8 py-5">
              <form className="flex flex-col gap-7 " onSubmit={handleSubmit}>
                <PasswordField
                  value={password}
                  onChange={(value) => setPassword(value as string)}
                  label="Old Password"
                  required={true}
                  placeHolder="Old Password"

                />

                <PasswordField
                  value={newPassword}
                  onChange={(value) => setNewPassword(value as string)}
                  label="New Password"
                  required={true}
                  placeHolder="New Password"

                />
                <PasswordField
                  value={confirmPassword}
                  onChange={(value) => setConfirmPassword(value as string)}
                  label="Confirm New Password"
                  required={true}
                  placeHolder="Confirm New Password"
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmitting} variant="primary">
                    {isSubmitting ? "Saving..." : "Save"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>)}

    </div>
    )
}
