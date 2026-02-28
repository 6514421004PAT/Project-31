import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-10">
      <h1 className="text-4xl font-black text-black mb-8">ระบบจัดการออเดอร์</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        
        <Link href="/stocks" className="p-8 bg-white shadow-lg rounded-2xl border-2 border-transparent hover:border-black transition-all group text-center">
  <h2 className="text-2xl font-bold text-gray-800 group-hover:text-black">
    เมนู
  </h2>
  <p className="text-black font-medium">
    รายการเมนู
  </p>
</Link>

     
        <Link href="/orders" className="p-8 bg-white shadow-lg rounded-2xl border-2 border-transparent hover:border-black transition-all group text-center">
  <h2 className="text-2xl font-bold text-gray-800 group-hover:text-black transition-colors">
    รายการสั่งซื้อ
  </h2>
  <p className="text-black font-medium">
    รายการสั่งซื้อ
  </p>
</Link>
      </div>
    </div>
  );
}