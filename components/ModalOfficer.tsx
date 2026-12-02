"use client"

import { RequestCreateOfficer, RequestUpdateOfficerName, RequestUpdateOfficerPassword, ResponseOfficer } from "@/hooks/useOfficer"
import TextField from "./TextField"
import Button from "./Button"
import { useState } from "react"

interface ModalOfficerProps{
  onClose: () => void
  isSubmitting: boolean
  onSubmitCreateOfficer: (payload: RequestCreateOfficer) => void
  onSubmitUpdateName?: (payload: RequestUpdateOfficerName) => void
  onSubmitUpdatePass?: (payload: RequestUpdateOfficerPassword) => void
  triggerCreateOfficer: null | undefined
  triggerUpdateOfficer: ResponseOfficer | undefined
}

export default function ModalOfficer({ isSubmitting, onClose, onSubmitCreateOfficer, onSubmitUpdateName, onSubmitUpdatePass, triggerCreateOfficer,triggerUpdateOfficer }: ModalOfficerProps) {
  const [name, setName] = useState(triggerUpdateOfficer ? triggerUpdateOfficer.name : "")
  const [username, setUsername] = useState(triggerUpdateOfficer ? triggerUpdateOfficer.username : "")
  const [password, setPassword]=useState("")
  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault()
    if (triggerCreateOfficer !== undefined) {
      onSubmitCreateOfficer({
        name: name,
        username: username,
        password: password
      })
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
      {/*<div className="p-5">
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black/40 ">
          <div className="bg-white p-5 rounded-[8px] min-w-75 ">
            <button onClick={() => onClose()}>X</button>
            <div className="gap-7 px-8 py-5">
              <form className="flex flex-col gap-7 " onSubmit={handleSubmit}>
                <TextField
                  value={nama}
                  onChange={(value) => setNama(value as string)}
                  label="Nama"
                />
                <TextField
                  value={alumni}
                  onChange={(value) => setAlumni(value as boolean)}
                  label="Alumni"
                  type="checkbox"
                />
                <SelectBox
                  value={memberClassificationId}
                  onChange={(value) => {
                    setMemberClassificationId(value);
                  }}
                  data={convertToDataSelect(data!)}
                  label="Member Classification"
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmiting} variant="primary">
                    {isSubmiting ? "Menyimpan..." : "Simpan"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>*/}
      {/*<div className="p-5">
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black/40 ">
          <div className="bg-white p-5 rounded-[8px] min-w-75 ">
            <button onClick={() => onClose()}>X</button>
            <div className="gap-7 px-8 py-5">
              <form className="flex flex-col gap-7 " onSubmit={handleSubmit}>
                <TextField
                  value={nama}
                  onChange={(value) => setNama(value as string)}
                  label="Nama"
                />
                <TextField
                  value={alumni}
                  onChange={(value) => setAlumni(value as boolean)}
                  label="Alumni"
                  type="checkbox"
                />
                <SelectBox
                  value={memberClassificationId}
                  onChange={(value) => {
                    setMemberClassificationId(value);
                  }}
                  data={convertToDataSelect(data!)}
                  label="Member Classification"
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmiting} variant="primary">
                    {isSubmiting ? "Menyimpan..." : "Simpan"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>*/}
    </div>
    )
}
