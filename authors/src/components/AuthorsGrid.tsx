'use client';

import { useEffect, useRef, useState } from "react";
import { useAuthorStore } from "@/store/AuthorStore";
import { Author } from "@/model/Author.interface";
import { AuthorEditForm } from "./EditAuthor";

export const AuthorsGrid = () => {
  const authors = useAuthorStore(s => s.authors);
  const setAuthors = useAuthorStore(s => s.setAuthors);
  const removeAuthor = useAuthorStore(s => s.removeAuthor); // 👈
  const hasHydrated = useAuthorStore(s => s.hasHydrated);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);

  const seededOnce = useRef(false);

  useEffect(() => {
    if (!hasHydrated) return;
    if (authors.length > 0) return;
    if (seededOnce.current) return;
    seededOnce.current = true;

    (async () => {
      const res = await fetch("/api/authors");
      const data: Author[] = await res.json();
      setAuthors(data);
    })();
  }, [hasHydrated, authors.length, setAuthors]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Authors</h1>

      {editingAuthor ? (
        <AuthorEditForm author={editingAuthor} onClose={() => setEditingAuthor(null)} />
      ) : authors.length === 0 ? (
        <p className="text-gray-500">No hay autores aún</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {authors.map((author) => (
            <div
              key={author.id}
              className={`p-4 border rounded shadow ${
                author.is_alive ? "bg-green-200" : "bg-red-200"
              }`}
            >
              
              
              <h2 className="font-bold text-black">
                {author.first_name} {author.last_name}
              </h2>
              <p className="text-black"><strong>País:</strong> {author.country}</p>
              <p className="text-black"><strong>Nacimiento:</strong> {author.birth_date}</p>
              <p className="text-black">{author.description}</p>
              <p className={author.is_alive ? "text-green-600" : "text-red-600"}>
              </p>

              <div className="flex gap-2 mt-2">
                <button
                  className="bg-black 500 text-white px-2 py-1 rounded"
                  onClick={() => setEditingAuthor(author)}
                >
                  Editar
                </button>
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded"
                  onClick={() => removeAuthor(author.id)} 
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
