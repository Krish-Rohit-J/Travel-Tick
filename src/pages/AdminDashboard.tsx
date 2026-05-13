import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Users, DollarSign, Activity, Sparkles, TrendingUp, Filter } from "lucide-react";

const revenueData = [
  { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 }, { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 8000 }, { name: 'May', value: 12000 }, { name: 'Jun', value: 15000 },
  { name: 'Jul', value: 20000 },
];

const aiMetricsData = [
  { name: 'Mon', converted: 20, generated: 100 },
  { name: 'Tue', converted: 30, generated: 120 },
  { name: 'Wed', converted: 40, generated: 140 },
  { name: 'Thu', converted: 35, generated: 150 },
  { name: 'Fri', converted: 50, generated: 180 },
  { name: 'Sat', converted: 80, generated: 200 },
  { name: 'Sun', converted: 90, generated: 220 },
];

const MetricCard = ({ title, value, icon: Icon, trend, isPositive }: any) => (
  <div className="glass-panel p-6 rounded-[2rem] relative overflow-hidden">
    <div className="flex justify-between items-start mb-4">
      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
        <Icon size={20} className="text-slate-500" />
      </div>
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${isPositive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        {trend}
      </span>
    </div>
    <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-1">{title}</p>
    <p className="text-3xl font-display font-bold text-slate-900">{value}</p>
  </div>
);

export default function AdminDashboard() {
  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Agency Overview</h1>
            <p className="text-slate-500 text-sm">Welcome back. Here is your Roamly performance summary.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 rounded-full glass-card text-slate-700 text-sm flex items-center gap-2 hover:bg-slate-50">
              <Filter size={16} /> Last 30 Days
            </button>
            <button className="px-6 py-2 rounded-full bg-[#1c1c1c] text-white font-bold text-sm hover:bg-teal-700 transition-colors shadow-lg">
              Generate Report
            </button>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <MetricCard title="Total Revenue" value="₹1.42Cr" icon={DollarSign} trend="+24.5%" isPositive={true} />
          <MetricCard title="Active Clients" value="8,492" icon={Users} trend="+12.2%" isPositive={true} />
          <MetricCard title="AI Conversions" value="48.2%" icon={Sparkles} trend="+5.4%" isPositive={true} />
          <MetricCard title="Avg. Booking Value" value="₹2.8L" icon={TrendingUp} trend="-2.1%" isPositive={false} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          
          {/* Revenue Chart */}
          <div className="lg:col-span-2 glass-panel p-8 rounded-[2.5rem]">
            <h3 className="font-bold text-slate-900 mb-6">Revenue Growth</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis stroke="#94a3b8" tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', borderColor: '#e2e8f0', borderRadius: '12px', color: '#1c1c1c' }}
                    itemStyle={{ color: '#1c1c1c' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Efficiency */}
          <div className="glass-panel p-8 rounded-[2.5rem]">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2"><Sparkles className="text-teal-600" size={18}/> AI Funnel Efficiency</h3>
            <div className="h-[250px] mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={aiMetricsData}>
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', borderColor: '#e2e8f0', borderRadius: '12px', color: '#1c1c1c' }}
                  />
                  <Line type="monotone" dataKey="generated" stroke="#cbd5e1" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="converted" stroke="#0d9488" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between items-center text-sm border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2 text-slate-600"><div className="w-3 h-3 rounded-full bg-slate-300"/> Itineraries Gen</div>
              <div className="flex items-center gap-2 text-slate-600"><div className="w-3 h-3 rounded-full bg-teal-600"/> Booked</div>
            </div>
          </div>
        </div>

        {/* Client Segments & Recent Bookings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-8 rounded-[2.5rem]">
            <h3 className="font-bold text-slate-900 mb-6">Recent AI Bookings</h3>
            <div className="space-y-4">
              {[
                { client: "Sarah M.", dest: "Kyoto, Japan", value: "₹3,40,000", ai: "99%" },
                { client: "James T.", dest: "Zermatt, Switzerland", value: "₹4,10,000", ai: "95%" },
                { client: "Elena R.", dest: "Ubud, Bali", value: "₹1,80,000", ai: "92%" },
                { client: "David W.", dest: "Reykjavik, Iceland", value: "₹5,20,000", ai: "98%" },
              ].map((b, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="font-bold text-sm text-slate-800">{b.client}</p>
                    <p className="text-xs text-slate-500">{b.dest}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-slate-800">{b.value}</p>
                    <p className="text-[10px] text-teal-600 font-bold">AI Match: {b.ai}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-8 rounded-[2.5rem] bg-gradient-to-br from-teal-50/50 to-white glow-border">
            <h3 className="font-bold font-display text-lg text-slate-900 mb-6">Roamly Engine Status</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Server Load</span>
                  <span className="text-green-600 font-bold">Optimal (24%)</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-green-500 w-[24%]" /></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">LLM Response Time</span>
                  <span className="text-teal-600 font-bold">1.2s avg</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-teal-500 w-[15%]" /></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Data Sync with Providers</span>
                  <span className="text-slate-800 font-bold">Real-time</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-800 w-full" /></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
