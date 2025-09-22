'use client';
import { useState } from "react";
import { Author } from "@/model/Author.interface";
import { useAuthorStore } from "@/store/AuthorStore";

export const AuthorForm = () => {
  const addAuthor = useAuthorStore((state) => state.addAuthor);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [isAlive, setIsAlive] = useState(true);
  const [description, setDescription] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

  
    if (!firstName || !lastName || !email || !country || !birthDate) {
      setError("Todos los campos obligatorios deben estar completos");
      return;
    }

    if (new Date(birthDate) > new Date()) {
      setError("La fecha de nacimiento no puede estar en el futuro");
      return;
    }

    try {
      const response = await fetch("/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          country,
          is_alive: isAlive,
          description,
          birth_date: birthDate,
        }),
      });

      if (!response.ok) throw new Error("Error al crear autor");

      const newAuthor: Author = await response.json();

    
      addAuthor(newAuthor);

     
      setFirstName("");
      setLastName("");
      setEmail("");
      setCountry("");
      setIsAlive(true);
      setDescription("");
      setBirthDate("");
      setError("");

      alert("Autor creado exitosamente");
    } catch (err) {
      setError("No se pudo crear el autor");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 border rounded bg-gray-100"
    >
      <input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Nombre" className="border p-2 text-black" />
      <input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Apellido" className="border p-2 text-black" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="border p-2 text-black" />
      <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="País" className="border p-2 text-black" />
     <input
        value={birthDate}
        onChange={(e) => setBirthDate(e.target.value)}
        type="date"
        max={today} 
        className="border p-2 text-black"
      />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descripción" className="border p-2 text-black" />

      <label className="flex items-center gap-2 text-black">
        <input type="checkbox" checked={isAlive} onChange={(e) => setIsAlive(e.target.checked)} />
        ¿Vive?
      </label>

      {error && <span className="text-red-500">{error}</span>}

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Crear Autor
      </button>
    </form>
  );
};
