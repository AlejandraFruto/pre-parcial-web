'use client';
import { useState } from "react";
import { Author } from "@/model/Author.interface";
import { useAuthorStore } from "@/store/AuthorStore";

interface Props {
  author: Author;
  onClose: () => void;
}

export const AuthorEditForm = ({ author, onClose }: Props) => {
  const { updateAuthor } = useAuthorStore();

  const [firstName, setFirstName] = useState(author.first_name);
  const [lastName, setLastName] = useState(author.last_name);
  const [email, setEmail] = useState(author.email);
  const [country, setCountry] = useState(author.country);
  const [isAlive, setIsAlive] = useState(author.is_alive);
  const [description, setDescription] = useState(author.description ?? "");
  const [birthDate, setBirthDate] = useState(author.birth_date ?? "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const updated: Author = {
      ...author,
      first_name: firstName,
      last_name: lastName,
      email,
      country,
      is_alive: isAlive,
      description,
      birth_date: birthDate,
    };

    await fetch(`/api/authors/${author.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    updateAuthor(updated);

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-4 border bg-gray-100 rounded">
      <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="border p-2 text-black" />
      <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="border p-2 text-black" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 text-black" />
      <input value={country} onChange={(e) => setCountry(e.target.value)} className="border p-2 text-black" />
      <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="border p-2 text-black" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 text-black" />
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={isAlive} onChange={(e) => setIsAlive(e.target.checked)} />
        ¿Vive?
      </label>
      <div className="flex gap-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Guardar</button>
        <button type="button" onClick={onClose} className="bg-gray-400 text-white px-4 py-2 rounded">Cancelar</button>
      </div>
    </form>
  );
};
