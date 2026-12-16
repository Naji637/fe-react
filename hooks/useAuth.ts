import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const ME_KEY = ["me"]

export interface RequestLogin{
  username: string;
  password:string
}


async function login(payload:RequestLogin):Promise<void> {
  await api.post("/auth/login",payload)
}
async function logout(): Promise<void>{
  await api.post("/auth/logout")
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: RequestLogin) => login(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ME_KEY }),
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => logout(),
    onSuccess:()=>queryClient.invalidateQueries({queryKey:ME_KEY})
  })
}
