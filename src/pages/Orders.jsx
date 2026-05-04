import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiXCircle,
  FiShoppingCart,
} from "react-icons/fi";

const ITEMS_PER_PAGE = 5;

// =========================================
// STATUS BADGE COMPONENT
// =========================================
function StatusBadge({ status }) {
  // Palet earthy untuk masing-masing status order
  const styles =
    status === "Completed"
      ? "bg-[#EAF0E4] text-[#4A5E35] border-[#D1DBC7]"
      : status === "Pending"
      ? "bg-[#FDF6E3] text-[#967132] border-[#E5D5B5]"
      : "bg-[#F2E6E6] text-[#B85C5C] border-[#E8D1D1]";

  return (
    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${styles} shadow-sm`}>
      {status}
    </span>
  );
}

// =========================================
// TABLE ROW COMPONENT
// =========================================
function TableRow({ id, customer, total, status, date }) {
  return (
    <tr className="border-b border-[#E8E2DD] hover:bg-[#FAFAFA] transition-colors group">
      <td className="px-6 py-4 text-sm text-[#8A817A] font-medium">
        #ORD-{String(id).padStart(3, "0")}
      </td>

      <td className="px-6 py-4">
        <div className="text-sm font-semibold text-[#2B2420]">{customer}</div>
      </td>

      <td className="px-6 py-4 text-sm font-semibold text-[#2B2420]">{total}</td>

      <td className="px-6 py-4">
        <StatusBadge status={status} />
      </td>

      <td className="px-6 py-4 text-sm text-[#8A817A]">{date}</td>

      <td className="px-6 py-4">
        <div className="flex items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
          <button
            title="View Details"
            className="p-2 text-[#8A817A] hover:text-[#79553D] hover:bg-[#79553D]/10 rounded-lg transition-all"
          >
            <FiEye className="text-lg" />
          </button>
          <button
            title="Cancel Order"
            className="p-2 text-[#8A817A] hover:text-[#B85C5C] hover:bg-[#B85C5C]/10 rounded-lg transition-all"
          >
            <FiXCircle className="text-lg" />
          </button>
        </div>
      </td>
    </tr>
  );
}

// =========================================
// MAIN PAGE COMPONENT
// =========================================
export default function Orders() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Menggunakan useMemo agar data tidak di-recreate setiap kali render/typing di search
  const data = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: 100 + i,
      customer: ["Rafi", "Andi", "Siti", "Budi"][i % 4] + " " + (i + 1),
      status: ["Pending", "Completed", "Cancelled"][i % 3],
      total: new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format((i + 1) * 15000),
      date: `2026-04-${String((i % 30) + 1).padStart(2, "0")}`,
    }));
  }, []);

  const filtered = data.filter((o) =>
    o.customer.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = filtered.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto font-sans">
      
      {/* =========================================
          HEADER SECTION
          ========================================= */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 
            className="text-3xl font-bold text-[#2B2420] tracking-tight"
            style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
          >
            Orders
          </h1>
          <p className="text-sm text-[#8A817A] mt-2 font-medium">
            Track and manage incoming TimberCraft orders and transactions.
          </p>
        </div>

        <button
          onClick={() => navigate("/orders/add")}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#79553D] hover:bg-[#614330] text-white px-5 py-2.5 rounded-xl shadow-sm shadow-[#79553D]/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#79553D] transition-all duration-200 active:scale-[0.98] font-semibold text-sm"
        >
          <FiShoppingCart className="text-base" /> Create Order
        </button>
      </div>

      {/* =========================================
          SEARCH & FILTER BAR
          ========================================= */}
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <FiSearch className="text-[#8A817A] text-lg" />
          </div>
          <input
            type="text"
            placeholder="Search by customer name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2DD] rounded-xl text-sm text-[#2B2420] placeholder-[#8A817A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#79553D]/30 focus:border-[#79553D] transition-all duration-200 shadow-sm shadow-[#2B2420]/5"
          />
        </div>
      </div>

      {/* =========================================
          DATA TABLE
          ========================================= */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-[#E8E2DD] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#FAFAFA] border-b border-[#E8E2DD] text-[#8A817A] text-xs uppercase tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Order Date</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((o) => (
                <TableRow key={o.id} {...o} />
              ))}

              {currentData.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center text-[#8A817A]">
                      <FiSearch className="text-4xl mb-3 opacity-30" />
                      <p className="text-sm font-semibold">No orders found</p>
                      <p className="text-xs mt-1">Try adjusting your search keyword</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* =========================================
            PAGINATION
            ========================================= */}
        {filtered.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-6 py-4 border-t border-[#E8E2DD] bg-[#FAFAFA]/50">
            <p className="text-sm text-[#8A817A] font-medium">
              Showing <span className="text-[#2B2420] font-semibold">{start + 1}</span> to{" "}
              <span className="text-[#2B2420] font-semibold">
                {Math.min(start + ITEMS_PER_PAGE, filtered.length)}
              </span>{" "}
              of <span className="text-[#2B2420] font-semibold">{filtered.length}</span> entries
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => p - 1)}
                disabled={currentPage === 1}
                className="p-2 border border-[#E8E2DD] bg-white rounded-lg text-[#8A817A] hover:bg-[#F5F5F5] hover:text-[#79553D] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <FiChevronLeft className="text-lg" />
              </button>

              <div className="text-sm font-semibold px-2 text-[#2B2420]">
                {currentPage} <span className="text-[#8A817A] font-normal">/ {totalPages}</span>
              </div>

              <button
                onClick={() => setCurrentPage((p) => p + 1)}
                disabled={currentPage === totalPages}
                className="p-2 border border-[#E8E2DD] bg-white rounded-lg text-[#8A817A] hover:bg-[#F5F5F5] hover:text-[#79553D] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <FiChevronRight className="text-lg" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}