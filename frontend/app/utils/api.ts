export interface CategoryResponse {
  id: number;
  name: string;
  className: string;
  count: number;
}

export interface NoteResponse {
  id: number;
  category: number;
  category_id: number;
  category_name: string;
  category_className: string;
  content: string;
  created_at: string;
  updated_at: string;
}

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export async function fetchCategories(accessToken?: string): Promise<CategoryResponse[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${apiUrl}/categories/`, {
    method: 'GET',
    credentials: 'include',
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }

  const data: PaginatedResponse<CategoryResponse> = await response.json();
  return data.results;
}

export async function fetchNotes(accessToken?: string): Promise<NoteResponse[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${apiUrl}/notes/`, {
    method: 'GET',
    credentials: 'include',
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch notes');
  }

  const data: PaginatedResponse<NoteResponse> = await response.json();
  return data.results;
}

export interface CreateNoteRequest {
  category: number | null;
  content: string;
}

export interface UpdateNoteRequest {
  category?: number | null;
  content?: string;
}

export async function createNote(note: CreateNoteRequest, accessToken?: string): Promise<NoteResponse> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${apiUrl}/notes/`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify(note),
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || errorData.error || 'Failed to create note');
  }

  return response.json();
}

export async function updateNote(noteId: number, note: UpdateNoteRequest, accessToken?: string): Promise<NoteResponse> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${apiUrl}/notes/${noteId}/`, {
    method: 'PUT',
    credentials: 'include',
    headers,
    body: JSON.stringify(note),
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || errorData.error || 'Failed to update note');
  }

  return response.json();
}
