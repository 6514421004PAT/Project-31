import { PrismaClient } from "@prisma/client";

// 1. ต้องมีการสร้าง Instance ของ PrismaClient ก่อนเสมอในทุกไฟล์ API
const prisma = new PrismaClient();

// ฟังก์ชันดึงข้อมูล (ที่ยังติดตัวแดงอยู่)
export async function GET() {
  try {
    const allOrders = await prisma.orders.findMany({
      orderBy: { id: 'desc' } 
    });
    return Response.json(allOrders);
  } catch (error) {
    console.error("GET Error:", error);
    return Response.json({ error: "โหลดข้อมูลไม่สำเร็จ" }, { status: 500 });
  }
}

// ฟังก์ชันบันทึกข้อมูล (POST)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { menu_name, price, qty } = body;

    const newOrder = await prisma.orders.create({
      data: {
        menu_name: menu_name,
        price: Number(price),
        quantity: Number(qty),
        total_price: Number(price) * Number(qty),
      },
    });

    return Response.json(newOrder);
  } catch (error: any) {
    console.error("POST Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}