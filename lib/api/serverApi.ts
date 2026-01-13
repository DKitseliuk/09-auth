// @/lib/apiServer.ts

import { cookies } from 'next/headers';
import { AxiosResponse } from 'axios';
import { FetchNotesResponse, Note } from '@/types/note';
import { nextServer } from './api';
import { User } from '@/types/user';

const fetchNotes = async (
  page: number = 1,
  search?: string,
  tag?: string
): Promise<FetchNotesResponse> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage: 12,
      search,
      tag,
    },
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};

const fetchNoteById = async (id: string): Promise<Note> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};

const checkSession = async (): Promise<AxiosResponse<{ success: boolean }>> => {
  const cookieStore = await cookies();
  const res = await nextServer.get<{ success: boolean }>('/auth/session', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return res;
};

const getMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<User>('/users/me', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};

export { fetchNotes, fetchNoteById, checkSession, getMe };
