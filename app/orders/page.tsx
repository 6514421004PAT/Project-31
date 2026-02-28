"use client";
import { useEffect, useState } from "react";

export default function OrderPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [form, setForm] = useState({ menu_name: "", price: "", quantity: "" });
  const [loading, setLoading] = useState(false);
  
  // เพิ่ม State สำหรับเก็บ ID ที่กำลังแก้ไข (ถ้าเป็น null แปลว่ากำลังเพิ่มใหม่)
  const [editId, setEditId] = useState<number | null>(null);

  const loadOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (Array.isArray(data)) setOrders(data);
    } catch (err) {
      console.error("โหลดข้อมูลล้มเหลว:", err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // --- ฟังก์ชันแก้ไข (ตัวที่ทำให้เครื่องหมายแดงหายไป) ---
  const handleEditClick = (item: any) => {
    setEditId(item.id); // บันทึกว่าเรากำลังแก้ ID นี้นะ
    setForm({
      menu_name: item.menu_name,
      price: item.price.toString(),
      quantity: item.quantity.toString(),
    });
    // เลื่อนหน้าจอขึ้นไปที่ฟอร์มด้านบน
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!form.menu_name || !form.price || !form.quantity) return alert("กรุณากรอกข้อมูลให้ครบถ้วน");

    setLoading(true);
    try {
      // ตรวจสอบว่าต้องยิงไปที่ API ไหน (ถ้ามี editId ให้ใช้ PUT เพื่อแก้ไข)
      const url = editId ? `/api/orders/${editId}` : "/api/orders";
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          menu_name: form.menu_name,
          price: form.price,
          qty: form.quantity,
        }),
      });

      if (res.ok) {
        setForm({ menu_name: "", price: "", quantity: "" });
        setEditId(null); // ล้างสถานะการแก้ไข กลับสู่โหมดเพิ่มปกติ
        loadOrders();
      }
    } catch (err) {
      alert("เกิดข้อผิดพลาดในการบันทึก");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบรายการนี้ใช่หรือไม่?")) return;
    try {
      await fetch(`/api/orders/${id}`, { method: "DELETE" });
      loadOrders();
    } catch (err) {
      alert("ลบไม่สำเร็จ");
    }
  };

  return (
    <div className="p-10 max-w-4xl mx-auto min-h-screen bg-white">
      <div className="mb-10 bg-white p-6 rounded-xl shadow-md border">
        {/* เปลี่ยนหัวข้อตามสถานะ */}
        <h1 className="text-2xl font-bold mb-4 text-center text-black">
          {editId ? " แก้ไขรายการสินค้า" : " เพิ่มรายการสินค้า"}
        </h1>
        
        <div className="space-y-4 text-black">
          <input
            className="border w-full p-2 rounded-lg"
            placeholder="ชื่อเมนู"
            value={form.menu_name}
            onChange={(e) => setForm({ ...form, menu_name: e.target.value })}
          />
          <input
            className="border w-full p-2 rounded-lg"
            placeholder="ราคา"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className="border w-full p-2 rounded-lg"
            placeholder="จำนวน"
            type="number"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />
          
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`flex-1 py-3 rounded-lg font-bold text-white transition ${
                editId ? "bg-blue-600 hover:bg-blue-700" : "bg-black hover:bg-gray-800"
              }`}
            >
              {loading ? "กำลังบันทึก..." : editId ? "บันทึกการแก้ไข" : "บันทึกรายการขาย"}
            </button>
            
            {editId && (
              <button
                onClick={() => { setEditId(null); setForm({ menu_name: "", price: "", quantity: "" }); }}
                className="bg-gray-200 px-6 py-3 rounded-lg font-bold text-black hover:bg-gray-300"
              >
                ยกเลิก
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md border overflow-hidden">
        <table className="w-full text-black">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3 text-left">ชื่อเมนู</th>
              <th className="p-3">ราคา</th>
              <th className="p-3">จำนวน</th>
              <th className="p-3">ยอดรวม</th>
              <th className="p-3">จัดการ</th>
            </tr>
          </thead>
          <tbody>
  {orders.length === 0 ? (
    <tr>
      <td colSpan={5} className="p-5 text-center text-gray-400">
        ยังไม่มีข้อมูลรายการขาย
      </td>
    </tr>
  ) : (
    orders.map((item) => (
      <tr key={item.id} className="border-t text-center hover:bg-gray-50 transition">
        <td className="p-4 text-left font-semibold">{item.menu_name}</td>
        <td className="p-4">{Number(item.price).toLocaleString()} ฿</td>
        <td className="p-4">{item.quantity}</td>
        <td className="p-4 font-bold text-black">
          {(Number(item.price) * item.quantity).toLocaleString()} ฿
        </td>
        <td className="p-4">
          {/* ส่วนของปุ่ม แก้ไข และ ลบ แบบสี่เหลี่ยมดำ */}
          <div className="flex justify-center gap-2">
            <button
              onClick={() => handleEditClick(item)}
              className="bg-black text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-800 transition shadow-sm"
            >
              แก้ไข
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              className="bg-black text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-800 transition shadow-sm"
            >
              ลบ
            </button>
          </div>
        </td>
      </tr>
    ))
  )}
</tbody>
 </table>
   </div>
  </div>
  );
}