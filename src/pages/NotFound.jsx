import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="flex relative items-center justify-center min-h-[80vh] px-6 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      
      {/* Efek Glow Latar Belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#A67C52]/15 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative text-center max-w-md z-10 flex flex-col items-center">
        
        {/* Tipografi 404 Dual-Layer dengan Font Serif */}
        <div 
          className="relative mb-2"
          style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
        >
          {/* Bayangan Angka di Belakang */}
          <h1 className="text-[7rem] sm:text-[9rem] font-black text-[#A67C52]/20 leading-none tracking-tighter select-none">
            404
          </h1>
          {/* Angka Utama di Depan */}
          <div className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl font-bold text-[#2B2420]">
            404
          </div>
        </div>

        {/* Judul & Deskripsi */}
        <h2 
          className="text-2xl font-bold text-[#2B2420] tracking-tight"
          style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
        >
          Oops! Salah Alamat
        </h2>
        
        <p className="text-[#8A817A] font-medium mt-3 text-sm sm:text-base leading-relaxed">
          Halaman yang Anda cari mungkin telah dihapus, dipindahkan, atau memang belum tersedia di sistem kami.
        </p>

        {/* Tombol Kembali */}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 mt-8 bg-[#79553D] hover:bg-[#614330] text-white font-bold px-6 py-3 rounded-xl shadow-md shadow-[#79553D]/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#79553D] transition-all duration-200 active:scale-[0.98]"
        >
          <FiHome className="text-lg" />
          Kembali ke Dashboard
        </Link>
        
      </div>
    </div>
  );
}