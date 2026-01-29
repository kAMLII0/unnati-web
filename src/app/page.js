"use client";
import React, { useState } from 'react';
import 'boxicons/css/boxicons.min.css';

export default function UnnatiApp() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  
  // State for Soil Data (Shared between Technician and Dashboard)
  const [soilMetrics, setSoilMetrics] = useState({
    n: 140, p: 45, k: 210, 
    id: "SMP-2024-X88",
    status: { n: "Optimal", p: "Medium Low", k: "Excellent" }
  });

  // Handler for Technician Entry
  const handleUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const n = formData.get('n');
    const p = formData.get('p');
    const k = formData.get('k');
    
    setSoilMetrics({
      ...soilMetrics,
      n: n || soilMetrics.n,
      p: p || soilMetrics.p,
      k: k || soilMetrics.k,
      status: {
        n: n > 150 ? "Excellent" : "Optimal",
        p: p > 40 ? "Optimal" : "Medium Low",
        k: k > 200 ? "Excellent" : "Optimal"
      }
    });
    alert("Database Updated Successfully!");
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-['Poppins'] text-gray-700">
      
      {/* --- SHARED SIDEBAR --- */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-[#2D6A4F] p-1.5 rounded-lg text-white">
            <i className='bx bx-leaf text-xl'></i>
          </div>
          <h1 className="text-2xl font-bold text-[#2D6A4F]">Unnati</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem active={activeTab === "Dashboard"} onClick={() => setActiveTab("Dashboard")} icon="bx-grid-alt" label="Dashboard" />
          <NavItem active={activeTab === "Soil Lab"} onClick={() => setActiveTab("Soil Lab")} icon="bx-flask" label="Soil Lab" />
          <NavItem active={activeTab === "Marketplace"} onClick={() => setActiveTab("Marketplace")} icon="bx-store" label="Marketplace" />
          <NavItem active={activeTab === "Learn"} onClick={() => setActiveTab("Learn")} icon="bx-book-open" label="Learn" />
        </nav>

        <div className="mt-auto pt-6 border-t flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 overflow-hidden border border-emerald-200">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh" alt="avatar" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight text-gray-800">Rajesh Kumar</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Farmer / Member</p>
          </div>
        </div>
      </aside>

      {/* --- DYNAMIC MAIN CONTENT AREA --- */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
              {activeTab === "Dashboard" ? "Namaste, Rajesh" : activeTab}
            </h2>
            <p className="text-gray-400 flex items-center gap-2 mt-1 text-sm font-medium">
              <i className='bx bx-cloud-light-rain text-emerald-600'></i> 28°C, Partly Cloudy • Punjab, India
            </p>
          </div>
          <div className="text-gray-400 text-xs font-bold flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
            <i className='bx bx-calendar text-emerald-600'></i> OCTOBER 24, 2024
          </div>
        </header>

        {activeTab === "Dashboard" && (
          <div className="animate-in fade-in duration-500">
            {/* Soil Health Overview */}
            <section className="mb-10">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-800">
                <i className='bx bx-leaf text-green-600'></i> Soil Health Overview
              </h3>
              <div className="grid grid-cols-3 gap-6">
                <MetricCircle label="Nitrogen" value="N" current={soilMetrics.n} color="border-green-500" status={soilMetrics.status.n} statusColor="bg-green-100 text-green-700" />
                <MetricCircle label="Phosphorus" value="P" current={soilMetrics.p} color="border-yellow-500" status={soilMetrics.status.p} statusColor="bg-orange-100 text-orange-700" />
                <MetricCircle label="Potassium" value="K" current={soilMetrics.k} color="border-green-700" status={soilMetrics.status.k} statusColor="bg-green-100 text-green-700" />
              </div>
            </section>

            {/* Smart Recommendation */}
            <section>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-800">
                <i className='bx bx-wand text-green-600'></i> Smart Recommendation
              </h3>
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex gap-8">
                <img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400" className="w-52 h-52 rounded-2xl object-cover shadow-lg" alt="Wheat" />
                <div>
                  <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-extrabold flex items-center w-fit gap-1 mb-4 uppercase tracking-wider">
                    <i className='bx bx-check-circle'></i> 98% Match for your soil
                  </span>
                  <h4 className="text-2xl font-bold mb-3 text-gray-800">Sharbati Wheat (MP Grade)</h4>
                  <p className="text-gray-500 leading-relaxed text-sm font-medium">
                    Based on your current N-P-K levels and weather forecast, Sharbati Wheat is predicted to yield 15% higher returns this season. Requires minimal phosphorus supplementation.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === "Soil Lab" && (
          <div className="grid grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
             <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h4 className="font-bold text-xl mb-4">Lab Activity Log</h4>
                <div className="space-y-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <i className='bx bx-file text-emerald-600 text-xl'></i>
                        <span className="text-sm font-bold">Sample #RT-00{i} Verified</span>
                      </div>
                      <span className="text-xs text-gray-400">2h ago</span>
                    </div>
                  ))}
                </div>
             </div>
             <div className="bg-[#2D6A4F] p-8 rounded-3xl text-white">
                <h4 className="font-bold text-xl mb-2">Lab Performance</h4>
                <p className="text-emerald-100 text-sm mb-6">You have verified 42 samples this week.</p>
                <div className="text-4xl font-bold">89%</div>
                <p className="text-[10px] uppercase tracking-widest mt-2">Efficiency Rating</p>
             </div>
          </div>
        )}

        {activeTab === "Marketplace" && (
          <div className="grid grid-cols-3 gap-6">
            {['Wheat', 'Rice', 'Maize', 'Soybean', 'Potatoes', 'Cotton'].map(crop => (
              <div key={crop} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-300 transition-all cursor-pointer group">
                <div className="h-32 bg-gray-100 rounded-xl mb-3 overflow-hidden">
                  <img src={`https://source.unsplash.com/featured/?${crop},agriculture`} className="w-full h-full object-cover group-hover:scale-110 transition" alt={crop} />
                </div>
                <p className="font-bold text-gray-800">{crop}</p>
                <p className="text-emerald-600 font-bold text-sm">₹ 2,400 / Quintal</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* --- RIGHT PANEL (TECHNICIAN ENTRY) --- */}
      <aside className="w-[340px] bg-white border-l border-gray-200 p-8 sticky top-0 h-screen overflow-y-auto">
        <h3 className="text-xl font-bold mb-1">Technician Entry</h3>
        <p className="text-xs text-gray-400 mb-8">Update soil metrics rapidly</p>

        <div className="border-2 border-dashed border-gray-100 rounded-2xl p-10 flex flex-col items-center justify-center mb-8 bg-gray-50/50 hover:bg-emerald-50 hover:border-emerald-200 transition-all cursor-pointer group">
          <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-3 group-hover:bg-emerald-600 transition">
            <i className='bx bx-scan text-emerald-600 text-2xl group-hover:text-white'></i>
          </div>
          <p className="text-emerald-700 text-[10px] font-black uppercase tracking-widest">Scan Sample QR</p>
        </div>

        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sample ID</label>
            <input type="text" name="id" defaultValue={soilMetrics.id} className="w-full mt-1 p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold outline-none focus:border-emerald-500" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nitrogen (N)</label>
              <input type="number" name="n" placeholder={soilMetrics.n} className="w-full mt-1 p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none font-bold" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phosphorus (P)</label>
              <input type="number" name="p" placeholder={soilMetrics.p} className="w-full mt-1 p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none font-bold" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Potassium (K)</label>
            <input type="number" name="k" placeholder={soilMetrics.k} className="w-full mt-1 p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none font-bold" />
          </div>

          <button type="submit" className="w-full bg-[#2D6A4F] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-6 hover:bg-[#1B4332] transition-all transform active:scale-95 shadow-lg shadow-emerald-900/10">
            <i className='bx bx-save text-xl'></i> Save Record
          </button>
        </form>
      </aside>
    </div>
  );
}

// --- HELPER COMPONENTS ---
function NavItem({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all ${active ? 'bg-emerald-50 text-emerald-700 font-bold shadow-sm' : 'text-gray-400 hover:bg-gray-50'}`}>
      <i className={`bx ${icon} text-xl`}></i>
      <span className="text-sm tracking-tight">{label}</span>
    </button>
  );
}

function MetricCircle({ label, value, current, color, status, statusColor }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 flex flex-col items-center">
      <div className={`w-28 h-28 rounded-full border-[6px] ${color} flex flex-col items-center justify-center mb-4 bg-white`}>
        <span className="text-4xl font-bold text-gray-800">{value}</span>
        <span className="text-[8px] font-black text-gray-400 uppercase">{current} mg/kg</span>
      </div>
      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">{label}</p>
      <span className={`${statusColor} px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest`}>
        {status}
      </span>
    </div>
  );
}