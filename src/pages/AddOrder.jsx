import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiCalendar, FiActivity, FiAlertCircle } from "react-icons/fi";

export default function AddOrder() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customer: "",
    total: "",
    status: "Pending",
    date: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // VALIDASI SEDERHANA
    if (!form.customer || !form.total || !form.date) {
      setError("Please fill in all required fields.");
      return;
    }

    console.log("DATA ORDER:", form);

    // Kembali ke halaman orders
    navigate("/orders");
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#FAFAFA] p-8 sm:p-10 rounded-[2rem] shadow-sm border border-[#E8E2DD] font-sans">
      
      {/* Header Form */}
      <div className="mb-8">
        <h1 
          className="text-3xl font-bold text-[#2B2420] tracking-tight"
          style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
        >
          Create New Order
        </h1>
        <p className="text-sm text-[#8A817A] mt-2 font-medium">
          Input the transaction details below to record a new order.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-6 flex items-center gap-2 bg-[#F2E6E6] border border-[#B85C5C]/30 text-[#B85C5C] px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
          <FiAlertCircle className="text-lg" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* =========================================
            CUSTOMER NAME
            ========================================= */}
        <div>
          <label className="block text-sm font-semibold text-[#2B2420] mb-1.5">
            Customer Name <span className="text-[#B85C5C]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiUser className="text-[#8A817A] text-lg" />
            </div>
            <input
              type="text"
              name="customer"
              value={form.customer}
              onChange={handleChange}
              placeholder="e.g. Jane Doe"
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#E8E2DD] rounded-xl text-[#2B2420] placeholder-[#8A817A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#79553D]/30 focus:border-[#79553D] transition-all duration-200 shadow-sm shadow-[#2B2420]/5"
            />
          </div>
        </div>

        {/* =========================================
            TOTAL PRICE
            ========================================= */}
        <div>
          <label className="block text-sm font-semibold text-[#2B2420] mb-1.5">
            Total Price <span className="text-[#B85C5C]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-[#8A817A] font-semibold text-sm">Rp</span>
            </div>
            <input
              type="number"
              name="total"
              value={form.total}
              onChange={handleChange}
              placeholder="100000"
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#E8E2DD] rounded-xl text-[#2B2420] placeholder-[#8A817A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#79553D]/30 focus:border-[#79553D] transition-all duration-200 shadow-sm shadow-[#2B2420]/5"
            />
          </div>
        </div>

        {/* =========================================
            STATUS SELECT
            ========================================= */}
        <div>
          <label className="block text-sm font-semibold text-[#2B2420] mb-1.5">
            Order Status
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiActivity className="text-[#8A817A] text-lg" />
            </div>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#E8E2DD] rounded-xl text-[#2B2420] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#79553D]/30 focus:border-[#79553D] transition-all duration-200 appearance-none cursor-pointer shadow-sm shadow-[#2B2420]/5"
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            {/* Custom dropdown arrow */}
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-[#8A817A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* =========================================
            ORDER DATE
            ========================================= */}
        <div>
          <label className="block text-sm font-semibold text-[#2B2420] mb-1.5">
            Order Date <span className="text-[#B85C5C]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiCalendar className="text-[#8A817A] text-lg" />
            </div>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#E8E2DD] rounded-xl text-[#2B2420] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#79553D]/30 focus:border-[#79553D] transition-all duration-200 shadow-sm shadow-[#2B2420]/5"
            />
          </div>
        </div>

        {/* =========================================
            ACTION BUTTONS
            ========================================= */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t border-[#E8E2DD] mt-8">
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#EFEBE7] hover:bg-[#E8E2DD] text-[#2B2420] font-semibold rounded-xl transition-colors duration-200"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 bg-[#79553D] hover:bg-[#614330] text-white font-semibold rounded-xl shadow-md shadow-[#79553D]/25 transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#79553D]"
          >
            Save Order
          </button>
        </div>

      </form>
    </div>
  );
}