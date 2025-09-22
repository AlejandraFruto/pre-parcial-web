'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Author } from '@/model/Author.interface';

interface AuthorState {
  authors: Author[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  setAuthors: (authors: Author[]) => void;
  addAuthor: (author: Author) => void;
  updateAuthor: (author: Author) => void;
  removeAuthor: (id: number) => void;   
}

export const useAuthorStore = create<AuthorState>()(
  persist(
    (set, get) => ({
      authors: [],
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      setAuthors: (authors) => set({ authors }),
      addAuthor: (author) => set({ authors: [...get().authors, author] }),
      updateAuthor: (updated) =>
        set({
          authors: get().authors.map((a) =>
            a.id === updated.id ? updated : a
          ),
        }),
      removeAuthor: (id) =>
        set({
          authors: get().authors.filter((a) => a.id !== id),
        }),
    }),
    {
      name: "author-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      partialize: (state) => ({ authors: state.authors }),
    }
  )
);
