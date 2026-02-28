import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// --- ฟังก์ชันสำหรับ ลบ (DELETE) ---
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await prisma.orders.delete({ where: { id: Number(id) } });
    return Response.json({ message: "ลบรายการสำเร็จ" });
  } catch (error) {
    return Response.json({ error: "ลบไม่ได้" }, { status: 500 });
  }
}

// --- ฟังก์ชันสำหรับ แก้ไข (PUT) ---
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const { menu_name, price, qty } = await req.json();
    const updated = await prisma.orders.update({
      where: { id: Number(id) },
      data: {
        menu_name: menu_name,
        price: Number(price),
        quantity: Number(qty),
        total_price: Number(price) * Number(qty),
      },
    });
    return Response.json(updated);
  } catch (error) {
    return Response.json({ error: "แก้ไขไม่ได้" }, { status: 500 });
  }
}