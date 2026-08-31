import React from 'react';
import { DailyReport } from '../../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { Eye, ShoppingCart, DollarSign, Video } from 'lucide-react';

interface ProgressChartsProps {
  reports: DailyReport[];
}

export const ProgressCharts: React.FC<ProgressChartsProps> = ({ reports }) => {
  // Sort reports chronologically for charts
  const sortedReports = [...reports].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Totals
  const totalViews = reports.reduce((acc, curr) => acc + curr.viewsCount, 0);
  const totalOrders = reports.reduce((acc, curr) => acc + curr.ordersCount, 0);
  const totalCommission = reports.reduce((acc, curr) => acc + curr.estimatedCommission, 0);
  const totalContent = reports.reduce((acc, curr) => acc + curr.contentCount, 0);

  // Format data for charts
  const chartData = sortedReports.map((r) => ({
    date: r.date.slice(5), // MM-DD
    fullDate: r.date,
    Views: r.viewsCount,
    Orders: r.ordersCount,
    Komisi: r.estimatedCommission,
    Konten: r.contentCount
  }));

  return (
    <div className="space-y-6">
      {/* Stat Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Views */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Views</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {totalViews.toLocaleString('id-ID')}
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">Dari {reports.length} laporan harian</span>
        </div>

        {/* Card 2: Total Orders */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Orders</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {totalOrders.toLocaleString('id-ID')} <span className="text-xs font-medium text-slate-500">pcs</span>
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">Produk terjual</span>
        </div>

        {/* Card 3: Total Komisi */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Estimasi Komisi</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-600">
            Rp {totalCommission.toLocaleString('id-ID')}
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">Akumulasi komisi</span>
        </div>

        {/* Card 4: Total Konten */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Konten</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Video className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {totalContent} <span className="text-xs font-medium text-slate-500">video</span>
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">Dipublikasi</span>
        </div>

      </div>

      {/* Interactive Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Tren Views & Order */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-900">Grafik Tren Views & Order Harian</h3>
            <p className="text-xs text-slate-500">Perkembangan jangkauan penonton dan konversi penjualan</p>
          </div>
          {chartData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-400">
              Belum ada data laporan harian
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip
                    formatter={(value: number) => [value.toLocaleString('id-ID'), '']}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Views"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorViews)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Chart 2: Pertumbuhan Komisi Harian */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-900">Grafik Estimasi Komisi Harian (Rp)</h3>
            <p className="text-xs text-slate-500">Hasil pendapatan komisi per hari laporan</p>
          </div>
          {chartData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-400">
              Belum ada data laporan harian
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    tickFormatter={(val) => `Rp${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Komisi']}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  />
                  <Bar dataKey="Komisi" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
