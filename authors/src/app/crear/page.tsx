'use client';
import { AuthorForm } from "@/components/AuthorForm";

export default function CrearPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Crear Autor</h1>
      <AuthorForm />
    </div>
  );
}
