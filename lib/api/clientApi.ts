// @/lib/apiClient.ts

import { nextServer } from './api';
import { User } from '@/types/user';
import { FetchNotesResponse, Note, NoteFormValues } from '@/types/note';

export type UserRegisterRequest = {
  email: string;
  password: string;
};

const fetchNotes = async (
  page: number = 1,
  search?: string,
  tag?: string
): Promise<FetchNotesResponse> => {
  const { data } = await nextServer.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage: 12,
      search,
      tag,
    },
  });
  return data;
};

const fetchNoteById = async (id: string): Promise<Note> => {
  const { data } = await nextServer.get<Note>(`/notes/${id}`);
  return data;
};

const createNote = async (newNote: NoteFormValues): Promise<Note> => {
  const { data } = await nextServer.post<Note>('/notes', newNote);
  return data;
};

const deleteNote = async (id: string): Promise<Note> => {
  const { data } = await nextServer.delete<Note>(`/notes/${id}`);
  return data;
};

const register = async (userData: UserRegisterRequest): Promise<User> => {
  const { data } = await nextServer.post<User>('/auth/register', userData);
  return data;
};

const login = async (userData: UserRegisterRequest): Promise<User> => {
  const { data } = await nextServer.post<User>('/auth/login', userData);
  return data;
};

const logout = async (): Promise<void> => {
  await nextServer.post('/auth/logout');
};

const checkSession = async (): Promise<boolean> => {
  const { data } = await nextServer.get<{ success: boolean }>('/auth/session');
  return data.success;
};

const getMe = async (): Promise<User> => {
  const { data } = await nextServer.get<User>('/users/me');
  return data;
};

const updateMe = async (username: string): Promise<User> => {
  const { data } = await nextServer.patch<User>('/users/me', { username });
  return data;
};

export {
  fetchNotes,
  fetchNoteById,
  createNote,
  deleteNote,
  register,
  login,
  logout,
  checkSession,
  getMe,
  updateMe,
};
