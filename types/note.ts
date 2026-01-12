// @types/types.ts

type FetchNotesResponse = {
  readonly notes: Note[];
  readonly totalPages: number;
};

type Note = {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
  createdAt: string;
  updatedAt: string;
};

type NoteFormValues = {
  title: string;
  content?: string;
  tag: NoteTag;
};

type NoteTag = 'Work' | 'Personal' | 'Meeting' | 'Shopping' | 'Todo';

export type { FetchNotesResponse, Note, NoteFormValues, NoteTag };
