
import { useCallback } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants';
import useLocalStorage from './useLocalStorage';

export const useUsers = () => {
  const [users, setUsers] = useLocalStorage<User[]>('pressflow-users', MOCK_USERS);

  const getUsers = useCallback(() => users, [users]);

  const updateUserStatus = useCallback((id: string, status: User['status']) => {
    setUsers(prev => prev.map(user => (user.id === id ? { ...user, status } : user)));
  }, [setUsers]);

  return { users, getUsers, updateUserStatus };
};
