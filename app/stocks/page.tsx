"use client";
import { useEffect, useState } from "react";

export default function MenuPage() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", price: "", qty: "" });
  const [editId, setEditId] = useState<number | null>(null);

  const loadData = async () => {
    try {
      const res = await fetch("/api/stocks", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data)) {
        setItems(data);
      }
    } catch (err) {
      console.error("Failed to load data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.qty) return alert("กรุณากรอกข้อมูลให้ครบ");

    const url = editId ? `/api/stocks/${editId}` : "/api/stocks";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), 
      });

      if (res.ok) {
        setForm({ name: "", price: "", qty: "" });
        setEditId(null);
        loadData();
      } else {
        const errorData = await res.json();
        alert(`ผิดพลาด: ${errorData.error || "ดำเนินการไม่สำเร็จ"}`);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  const onDelete = async (id: number) => {
    if (confirm("ยืนยันการลบ?")) {
      try {
        await fetch(`/api/stocks/${id}`, {
          method: "DELETE",
        });
        loadData();
      } catch (err) {
        console.error("Error deleting item:", err);
      }
    }
  };

  const startEdit = (item: any) => {
    setEditId(item.id);
    setForm({
      name: item.name,
      price: item.price.toString(),
      qty: item.qty.toString(),
    });
  };

  return (
    <div className="p-10 max-w-4xl mx-auto min-h-screen bg-white text-black">
      <h1 className="text-4xl font-black mb-8 text-center w-full">รายการสินค้า</h1>

      <div className="flex gap-2 mb-8 bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 shadow-sm">
        <input
          className="border p-2 rounded-lg flex-[2] outline-none focus:ring-2 focus:ring-black text-black"
          placeholder="ชื่อสินค้า"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 rounded-lg flex-1 text-black"
          placeholder="ราคา"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          className="border p-2 rounded-lg flex-1 text-black"
          placeholder="จำนวน"
          type="number"
          value={form.qty}
          onChange={(e) => setForm({ ...form, qty: e.target.value })}
        />

        <div className="flex flex-col gap-1">
          <button
            onClick={handleSubmit}
            className="bg-black text-white px-8 py-2 rounded-lg font-bold hover:opacity-90 transition"
          >
            {editId ? "อัปเดต" : "เพิ่ม"}
          </button>
          {editId && (
            <button
              onClick={() => {
                setEditId(null);
                setForm({ name: "", price: "", qty: "" });
              }}
              className="text-xs text-red-500 underline text-center cursor-pointer"
            >
              ยกเลิก
            </button>
          )}
        </div>
      </div>

      <div className="rounded-xl border shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-4 text-left">ชื่อ</th>
              <th className="p-4 text-center">ราคา</th>
              <th className="p-4 text-center">คงเหลือ</th>
              <th className="p-4 text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item: any) => (
              <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 font-bold text-black">{item.name}</td>
                <td className="p-4 text-center text-black">
                  {Number(item.price).toLocaleString()} ฿
                </td>
                <td className="p-4 text-center font-medium text-black">
                  {item.qty}
                </td>
                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => startEdit(item)}
                    className="bg-black text-white px-3 py-1 rounded-md text-sm hover:opacity-80 transition shadow-sm"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="bg-black text-white px-3 py-1 rounded-md text-sm hover:opacity-80 transition shadow-sm"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}