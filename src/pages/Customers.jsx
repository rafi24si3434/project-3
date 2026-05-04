import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiUserPlus,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiTrash2,
} from "react-icons/fi";

const ITEMS_PER_PAGE = 5;

// =========================================
// LOYALTY BADGE COMPONENT
// =========================================
function LoyaltyBadge({ loyalty }) {
  // Palet earthy untuk masing-masing tier
  const styles =
    loyalty === "Gold"
      ? "bg-[#FDF6E3] text-[#967132] border-[#E5D5B5]"
      : loyalty === "Silver"
      ? "bg-[#F5F5F5] text-[#6E6A67] border-[#E0DEDC]"
      : "bg-[#FAF0E6] text-[#8C5E3C] border-[#E3D1C1]";

  return (
    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${styles} shadow-sm`}>
      {loyalty}
    </span>
  );
}

// =========================================
// TABLE ROW COMPONENT
// =========================================
function TableRow({ id, name, email, phone, loyalty }) {
  return (
    <tr className="border-b border-[#E8E2DD] hover:bg-[#FAFAFA] transition-colors group">
      <td className="px-6 py-4 text-sm text-[#8A817A] font-medium">
        #{String(id).padStart(3, "0")}
      </td>

      <td className="px-6 py-4">
        <div className="text-sm font-semibold text-[#2B2420]">{name}</div>
      </td>

      <td className="px-6 py-4 text-sm text-[#8A817A]">{email}</td>

      <td className="px-6 py-4 text-sm text-[#8A817A]">{phone}</td>

      <td className="px-6 py-4">
        <LoyaltyBadge loyalty={loyalty} />
      </td>

      <td className="px-6 py-4">
        <div className="flex items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
          <button 
            title="View Details"
            className="p-2 text-[#8A817A] hover:text-[#79553D] hover:bg-[#79553D]/10 rounded-lg transition-all"
          >
            <FiEye className="text-lg" />
          </button>
          <button 
            title="Delete Customer"
            className="p-2 text-[#8A817A] hover:text-[#B85C5C] hover:bg-[#B85C5C]/10 rounded-lg transition-all"
          >
            <FiTrash2 className="text-lg" />
          </button>
        </div>
      </td>
    </tr>
  );
}

// =========================================
// MAIN PAGE COMPONENT
// =========================================
export default function Customers() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Generate Dummy Data
  const data = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i + 1,
      name: ["Amel", "Oza", "Rafif", "Aji"][i % 4] + " " + (i + 1),
      email: `user${i + 1}@Gmail.com`,
      phone: `08123${100000 + i}`,
      loyalty: ["Bronze", "Silver", "Gold"][i % 3],
    }));
  }, []);

  const filtered = data.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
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
            Customers
          </h1>
          <p className="text-sm text-[#8A817A] mt-2 font-medium">
            Manage your loyal TimberCraft customers and their tiers.
          </p>
        </div>

        <button
          onClick={() => navigate("/customers/add")}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#79553D] hover:bg-[#614330] text-white px-5 py-2.5 rounded-xl shadow-sm shadow-[#79553D]/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#79553D] transition-all duration-200 active:scale-[0.98] font-semibold text-sm"
        >
          <FiUserPlus className="text-base" /> Add Customer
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
            placeholder="Search by name..."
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
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Loyalty Tier</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((c) => (
                <TableRow key={c.id} {...c} />
              ))}

              {currentData.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center text-[#8A817A]">
                      <FiSearch className="text-4xl mb-3 opacity-30" />
                      <p className="text-sm font-semibold">No customers found</p>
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