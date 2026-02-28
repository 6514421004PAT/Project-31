import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
  const data = await prisma.stocks.findMany();
  return Response.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const res = await prisma.stocks.create({
    data: { 
      name: body.name, 
      price: parseFloat(body.price), 
      qty: parseInt(body.qty) 
    }
  });
  return Response.json(res);
}