import { NextResponse } from "next/server";

// 🔹 Usa let porque lo modificas
let AUTHORS = [
  {
    id: 1,
    first_name: "Gabriel",
    last_name: "García Márquez",
    email: "gabriel.garcia@example.com",
    country: "Colombia",
    is_alive: false,
    description: "Autor de Cien años de soledad y Premio Nobel de Literatura.",
    birth_date: "1927-03-06",
  },
  {
    id: 2,
    first_name: "Isabel",
    last_name: "Allende",
    email: "isabel.allende@example.com",
    country: "Chile",
    is_alive: true,
    description: "Escritora chilena reconocida por La casa de los espíritus.",
    birth_date: "1942-08-02",
  },
  {
    id: 3,
    first_name: "Jorge Luis",
    last_name: "Borges",
    email: "jorge.borges@example.com",
    country: "Argentina",
    is_alive: false,
    description: "Maestro de los cuentos fantásticos y filósofo literario.",
    birth_date: "1899-08-24",
  },
  {
    id: 4,
    first_name: "Mario",
    last_name: "Vargas Llosa",
    email: "mario.vargas@example.com",
    country: "Peru",
    is_alive: false, 
    description: "Novelista peruano y Premio Nobel de Literatura en 2010.",
    birth_date: "1936-03-28",
  },
];

export function GET() {
  
  return NextResponse.json([...AUTHORS]);
}

export async function POST(request: Request) {
  const body = await request.json();

  const nuevoAuthor = {
    id: AUTHORS.length + 1,
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    country: body.country,
    is_alive: body.is_alive ?? true,
    description: body.description || "Sin descripción",
    birth_date: body.birth_date || "1900-01-01",
  };

  AUTHORS.push(nuevoAuthor);
  return NextResponse.json(nuevoAuthor, { status: 201 });
}
