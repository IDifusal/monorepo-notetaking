import { create } from 'zustand';
import { fetchCategories, fetchNotes, createNote, updateNote, CategoryResponse, NoteResponse, CreateNoteRequest, UpdateNoteRequest } from '../utils/api';

interface Category {
    id: string;
    name: string;
    className: string;
    count: number;
}

export interface Note {
    category: string;
    id: string;
    content: string;
    created_at: string;
    updated_at: string;
    className: string;
}

interface ContentStore {
    categories: Category[];
    notes: Note[];
    isLoading: boolean;
    error: string | null;
    loadCategories: () => Promise<void>;
    loadNotes: () => Promise<void>;
    loadAll: () => Promise<void>;
    createNote: (note: CreateNoteRequest) => Promise<Note>;
    updateNote: (noteId: string, note: UpdateNoteRequest) => Promise<Note>;
}

const useContentStore = create<ContentStore>((set, get) => ({
    categories: [],
    notes: [],
    isLoading: false,
    error: null,

    loadCategories: async () => {
        try {
            const data = await fetchCategories();
            const categories: Category[] = data.map((cat) => ({
                id: cat.id.toString(),
                name: cat.name,
                className: cat.className,
                count: cat.count,
            }));
            set({ categories });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to load categories',
            });
            throw error;
        }
    },

    loadNotes: async () => {
        try {
            const data = await fetchNotes();
            const notes: Note[] = data.map((note) => ({
                id: note.id.toString(),
                category: note.category_name,
                className: note.category_className,
                content: note.content,
                created_at: note.created_at,
                updated_at: note.updated_at,
            }));
            set({ notes });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to load notes',
            });
            throw error;
        }
    },

    loadAll: async () => {
        set({ isLoading: true, error: null });
        try {
            const [categoriesData, notesData] = await Promise.all([
                fetchCategories(),
                fetchNotes(),
            ]);
            
            const categories: Category[] = categoriesData.map((cat) => ({
                id: cat.id.toString(),
                name: cat.name,
                className: cat.className,
                count: cat.count,
            }));

            const notes: Note[] = notesData.map((note) => ({
                id: note.id.toString(),
                category: note.category_name,
                className: note.category_className,
                content: note.content,
                created_at: note.created_at,
                updated_at: note.updated_at,
            }));

            set({ categories, notes, isLoading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to load data',
                isLoading: false 
            });
        }
    },

    createNote: async (noteData: CreateNoteRequest) => {
        try {
            const response = await createNote(noteData);
            const newNote: Note = {
                id: response.id.toString(),
                category: response.category_name,
                className: response.category_className,
                content: response.content,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };
            
            set((state) => ({
                notes: [newNote, ...state.notes],
            }));

            await get().loadCategories();
            
            return newNote;
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to create note',
            });
            throw error;
        }
    },

    updateNote: async (noteId: string, noteData: UpdateNoteRequest) => {
        try {
            const id = parseInt(noteId);
            const response = await updateNote(id, noteData);
            const updatedNote: Note = {
                id: response.id.toString(),
                category: response.category_name,
                className: response.category_className,
                content: response.content,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };
            
            set((state) => ({
                notes: state.notes.map((note) => 
                    note.id === noteId ? updatedNote : note
                ),
            }));

            await get().loadCategories();
            
            return updatedNote;
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to update note',
            });
            throw error;
        }
    },
}));

export default useContentStore;