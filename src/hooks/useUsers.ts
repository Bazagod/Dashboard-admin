import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createUser,
  deleteUser,
  fetchUsers,
  resetMockUsers,
  type CreateUserInput,
} from "@/api/mockUsersApi";
import { queryKeys } from "@/lib/queryKeys";

export function useUsersQuery(search: string) {
  return useQuery({
    queryKey: queryKeys.users.list(search),
    queryFn: () => fetchUsers(search),
  });
}

export function useCreateUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateUserInput) => createUser(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}

export function useDeleteUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}

export function useResetUsersMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: resetMockUsers,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}
