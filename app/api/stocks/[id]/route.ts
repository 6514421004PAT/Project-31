// app/api/stocks/[id]/route.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const updated = await prisma.stocks.update({
    where: { id: Number(id) },
    data: { 
      name: body.name, 
      price: parseFloat(body.price), 
      qty: parseInt(body.qty) 
    },
  });
  return Response.json(updated);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.stocks.delete({ where: { id: Number(id) } });
  return Response.json({ message: "Deleted" });
}