"use client"

import { useCreateOfficerMutation, useDeleteOfficerMutation, useOfficersQuery, useUpdateNameMutation, useUpdatePassMutation } from "@/hooks/useOfficer"
import { ResponseOfficer } from "@/hooks/useOfficer"
import Table from "@/components/Table"
import Button from "@/components/Button"
import { useState } from "react"
import ModalOfficer from "@/components/ModalOfficer"

export default function Page() {
  const [triggerCreateOfficer,setTriggerCreateOfficer]=useState<null|undefined>(undefined)
  const [triggerUpdateName, setTriggerUpdateName] = useState<ResponseOfficer | undefined>(undefined)
   const [triggerUpdatePass, setTriggerUpdatePass] = useState<ResponseOfficer | undefined>(undefined)
  const createOfficer = useCreateOfficerMutation()
  const updateName = useUpdateNameMutation()
  const updatePass=useUpdatePassMutation()
  const { data, isLoading } = useOfficersQuery()
  const deleteOficer = useDeleteOfficerMutation()
  return (<div className="flex flex-col">
    <div className="flex justify-between p-5 ">
      <div className="flex flex-col ">
        <h1 className="text-2xl font-medium ">Officer</h1>
        <p className="text-muted">Kelola data petugas perpustaakan.</p>
      </div>
      <div className="flex items-center ">
        <Button onClick={() => setTriggerCreateOfficer(null)} variant="primary">
          + Add Officer
        </Button>
        {(triggerCreateOfficer !== undefined || triggerUpdateName!==undefined || triggerUpdatePass!==undefined) && (
          <ModalOfficer
            triggerCreateOfficer={triggerCreateOfficer}
            triggerUpdateName={triggerUpdateName}
            triggerUpdatePass={triggerUpdatePass}
            isSubmitting={createOfficer.isPending||updateName.isPending||updatePass.isPending}
            onClose={() => { setTriggerCreateOfficer(undefined); setTriggerUpdateName(undefined); }}
            onSubmitCreateOfficer={(payload) => {
              createOfficer.mutate(
                payload,
                {
                  onSuccess: () => setTriggerCreateOfficer(undefined)
                }
              )
            }}
            onSubmitUpdateName={(payload) => {
              updateName.mutate(
                {
                  payload,
                 id:triggerUpdateName!.id
                },{onSuccess:()=>setTriggerUpdateName(undefined)}
              )
            }}
            onSubmitUpdatePass={(payload) => {
              updatePass.mutate(
                {
                  payload,
                  id:triggerUpdatePass!.id
                }, {
                  onSuccess:()=>setTriggerUpdatePass(undefined)
                }
              )
            }}
          />
        )}
      </div>
    </div>
    {isLoading && (
      <div>
        <h1>Fetching Data...</h1>
      </div>
    )}
    {!isLoading && (
      <Table<ResponseOfficer>
        data={data ?? []}
        keyFor={(p) => String(p.id)}
        column={[
          {
            header: "No",
            content: (_,index) => index+1,
          },
          {
            header: "Name",
            content: (c) => c.name,
          },
          {
            header: "Username",
            content: (c) => c.username,
          },
          {
            header: "Aksi",
            content: (c) => (
              <div className="flex gap-3">
                <Button onClick={() => setTriggerUpdateName(c)} variant="secondary">
                  Edit Nama
                </Button>
                <Button onClick={() => setTriggerUpdatePass(c)} variant="secondary">
                  Edit Password
                </Button>
                <Button
                  onClick={() => {
                    if (
                      window.confirm(
                        "Apakah Anda yakin ingin menghapus petugas ini?",
                      )
                    ) {
                      deleteOficer.mutate(c.id);
                    }
                  }}
                  variant="warning"
                >
                  Delete
                </Button>
              </div>
            ),
          },
        ]}
      ></Table>
    )}
  </div>)
}
