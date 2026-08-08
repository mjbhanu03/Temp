import { useQuery } from "@tanstack/react-query"
import { fetchFakeUsers, fetchUsers } from "../Api/useUser"

export const useUsersQuery = () => {
  return useQuery({
    queryKey: ["users-jsonplaceholder"],
    queryFn: fetchUsers
  })
}

export const useFakeStore = () =>{
  return useQuery({
    queryKey: ["users-fakeStore"],
    queryFn: fetchFakeUsers
  })
}