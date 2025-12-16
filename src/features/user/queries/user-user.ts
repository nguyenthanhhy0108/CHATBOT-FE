import { getUserDetails } from '@/action/user-actions';
import { useQuery } from '@tanstack/react-query';

const USER_QUERY_KEY = ['user'] as const;

export function useUserDetails() {
  return useQuery({
    queryKey: USER_QUERY_KEY,
    queryFn: () => getUserDetails(),
  });
}