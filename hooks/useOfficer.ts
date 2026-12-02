import {api} from "@/lib/axios"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

const OFFICER_KEY=["officers"]

export interface ResponseOfficer{
  id: string
  name: string
  username: string
}

export interface RequestCreateOfficer{
  name: string
  username: string
  password: string
}

export interface RequestUpdateOfficerName{
  name: string
  username:string
}

export interface RequestUpdateOfficerPassword{
  old_password: string
  new_password: string
}

async function getAllOfficer(): Promise<ResponseOfficer[]>{
  const res = await api.get<ResponseOfficer[] | null>("/officers")
  return res.data??[]
}

async function deleteOfficer(id: string):Promise<void>{
  await api.delete(`/officers/${id}`)
}

async function postOfficer(payload: RequestCreateOfficer): Promise<void>{
  await api.post("/officers",payload)
}

export function useOfficersQuery() {
  return useQuery<ResponseOfficer[]>({
    queryKey: OFFICER_KEY,
    queryFn: getAllOfficer,
  })
}

export function useDeleteOfficerMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteOfficer(id),
    onSuccess:()=>queryClient.invalidateQueries({queryKey:OFFICER_KEY})
  })
}

export function useCreateOfficerMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: RequestCreateOfficer) => postOfficer(payload),
    onSuccess:()=>queryClient.invalidateQueries({queryKey:OFFICER_KEY})
  })
}
