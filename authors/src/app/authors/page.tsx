import { AuthorsGrid } from "@/components/AuthorsGrid";
import { AuthorForm } from "@/components/AuthorForm";

export default function AuthorsPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Autores</h1>
      <div className="grid grid-cols-1 gap-6">
        <AuthorsGrid />
     
      </div>
    </div>
  );
}
