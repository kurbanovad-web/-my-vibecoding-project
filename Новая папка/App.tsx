
import React from 'react';
import { 
  Settings, 
  Bell, 
  Plus, 
  LayoutGrid, 
  Calendar, 
  MessageSquare, 
  FolderSearch,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  UserPlus,
  ArrowRight,
  Code2,
  PenTool,
  FlaskConical,
  Sigma,
  Percent,
  ChevronDown
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

// Components
const NavItem: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <button className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
    active ? 'bg-[#1a1a1a] text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'
  }`}>
    {label}
  </button>
);

const StatCard: React.FC<{
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}> = ({ title, value, change, trend, icon, color }) => (
  <div className="bg-white p-6 rounded-[2rem] shadow-sm relative overflow-hidden group">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <button className="text-gray-400 p-2 border border-gray-100 rounded-full hover:bg-gray-50 transition-colors">
        <ArrowUpRight size={18} />
      </button>
    </div>
    
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <span className="text-gray-500 text-sm">{title}</span>
        <div className={`flex items-center text-xs font-semibold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {trend === 'up' ? <TrendingUp size={12} className="mr-1"/> : <TrendingDown size={12} className="mr-1"/>}
          {change}
        </div>
      </div>
      <h3 className="text-4xl font-bold tracking-tight">{value}</h3>
    </div>
    
    <div className="mt-8 flex items-center justify-between">
      <div className="flex items-center gap-2 text-gray-400 text-xs font-medium">
        <span className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center">∞</span>
        Dynamic of changes
      </div>
      <span className="text-xs text-gray-400 font-medium">Monthly</span>
    </div>
  </div>
);

const TeamCard: React.FC = () => (
  <div className="bg-white p-6 rounded-[2rem] shadow-sm flex flex-col justify-between">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center">
          <UserPlus size={20} />
        </div>
        <span className="text-gray-900 font-medium">Team Members</span>
      </div>
      <button className="text-gray-400 p-2 border border-gray-100 rounded-full hover:bg-gray-50 transition-colors">
        <ArrowUpRight size={18} />
      </button>
    </div>

    <div className="mt-4">
      <h3 className="text-4xl font-bold tracking-tight">102</h3>
    </div>

    <div className="mt-8 flex items-center justify-between">
      <span className="text-sm text-gray-500">Manage Customers</span>
      <div className="flex -space-x-2">
        <button className="w-8 h-8 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-100 z-30">
          <Plus size={16} />
        </button>
        <img src="https://picsum.photos/id/64/40/40" className="w-8 h-8 rounded-full border-2 border-white z-20" alt="team" />
        <img src="https://picsum.photos/id/65/40/40" className="w-8 h-8 rounded-full border-2 border-white z-10" alt="team" />
        <img src="https://picsum.photos/id/66/40/40" className="w-8 h-8 rounded-full border-2 border-white" alt="team" />
      </div>
    </div>
  </div>
);

const chartData = [
  { name: 'Mon', active: 60, pause: 30 },
  { name: 'Tue', active: 80, pause: 35 },
  { name: 'Wed', active: 110, pause: 40 },
  { name: 'Thu', active: 90, pause: 32 },
  { name: 'Fri', active: 100, pause: 38 },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-[1440px] w-full bg-[#f8f9fa] rounded-[3rem] shadow-2xl overflow-hidden p-6 md:p-10 border border-white">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Cognify</h1>
          </div>

          <nav className="flex items-center gap-1 bg-white p-1.5 rounded-full shadow-sm">
            <NavItem label="Dashboard" active />
            <NavItem label="Calendar" />
            <NavItem label="Messages" />
            <NavItem label="Resources" />
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Settings size={20} />
            </button>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-green-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <img src="https://picsum.photos/id/101/40/40" alt="Profile" />
            </div>
          </div>
        </header>

        {/* Dashboard Title & Action */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Project Management Overview</h2>
          <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-medium hover:bg-black transition-colors shadow-lg shadow-gray-200">
            <Plus size={18} />
            New task
          </button>
        </div>

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <StatCard 
            title="Active Projects"
            value="426"
            change="12%"
            trend="down"
            icon={<LayoutGrid className="text-green-600" size={20} />}
            color="bg-green-100"
          />
          <StatCard 
            title="Total Tasks"
            value="1234"
            change="23%"
            trend="up"
            icon={<FolderSearch className="text-blue-600" size={20} />}
            color="bg-blue-100"
          />
          <TeamCard />
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Task Progress */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="text-gray-500 font-medium mb-1">Task Progress</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight">70%</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Average task progress</p>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-500 flex items-center justify-center">
                    <Code2 size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Development</p>
                    <p className="text-lg font-bold">87%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-500 flex items-center justify-center">
                    <PenTool size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Design</p>
                    <p className="text-lg font-bold">36%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-100 text-green-500 flex items-center justify-center">
                    <FlaskConical size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Testing</p>
                    <p className="text-lg font-bold">78%</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-end gap-3 h-48 mt-4">
              <div className="flex-1 bg-pink-500 rounded-t-2xl relative group cursor-pointer transition-all hover:scale-105" style={{ height: '87%' }}>
                <div className="striped-bg absolute inset-0 opacity-40 rounded-t-2xl"></div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">205</div>
              </div>
              <div className="flex-1 bg-blue-500 rounded-t-2xl relative group cursor-pointer transition-all hover:scale-105" style={{ height: '36%' }}>
                <div className="striped-bg absolute inset-0 opacity-40 rounded-t-2xl"></div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">106</div>
              </div>
              <div className="flex-1 bg-green-500 rounded-t-2xl relative group cursor-pointer transition-all hover:scale-105" style={{ height: '78%' }}>
                <div className="striped-bg absolute inset-0 opacity-40 rounded-t-2xl"></div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">168</div>
              </div>
            </div>
          </div>

          {/* Project Status */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-10">
              <h4 className="font-semibold text-gray-800">Project Status</h4>
              <div className="flex items-center gap-2">
                <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg"><Sigma size={18}/></button>
                <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg"><Percent size={18}/></button>
              </div>
            </div>

            <div className="relative flex justify-center mb-8">
              <svg className="w-44 h-44 transform -rotate-90">
                <circle cx="88" cy="88" r="76" stroke="#f3f4f6" strokeWidth="14" fill="transparent" />
                <circle cx="88" cy="88" r="76" stroke="#22c55e" strokeWidth="14" strokeDasharray="477" strokeDashoffset="240" strokeLinecap="round" fill="transparent" className="transition-all duration-1000" />
                <circle cx="88" cy="88" r="76" stroke="#3b82f6" strokeWidth="14" strokeDasharray="477" strokeDashoffset="380" strokeLinecap="round" fill="transparent" className="transition-all duration-1000" />
                <circle cx="88" cy="88" r="76" stroke="#ec4899" strokeWidth="14" strokeDasharray="477" strokeDashoffset="440" strokeLinecap="round" fill="transparent" className="transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
                <span className="text-4xl font-bold">426</span>
                <span className="text-xs text-gray-400 font-medium">projects</span>
              </div>
              <div className="absolute top-0 right-10 bg-white border border-gray-100 shadow-sm px-3 py-1 rounded-full flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-bold">143 (52%)</span>
              </div>
            </div>

            <div className="space-y-4 mt-auto">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500 font-medium">Completed</span>
                  <span className="font-bold">215/426</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 striped-bg w-[50%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500 font-medium">In progress</span>
                  <span className="font-bold">68/426</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500 w-[16%] opacity-70"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500 font-medium">Upcoming</span>
                  <span className="font-bold">143/426</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 striped-bg w-[34%] opacity-60"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Productivity Trend */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-semibold text-gray-800">Productivity Trend</h4>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-100">
                <Calendar size={14} />
                Daily
                <ChevronDown size={14} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 bg-[#1a1a1a] text-white px-3 py-1.5 rounded-full text-[10px] font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                24h active time
              </div>
              <div className="flex items-center gap-2 bg-pink-50 px-3 py-1.5 rounded-full text-[10px] font-bold text-pink-500">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
                1h 5m pause time
              </div>
            </div>

            <div className="h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fontSize: 10, fill: '#94a3b8'}}
                    padding={{ left: 10, right: 10 }}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="active" 
                    stroke="#3b82f6" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pause" 
                    stroke="#ec4899" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#ec4899', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                  <ReferenceLine x="Wed" stroke="#e2e8f0" strokeDasharray="3 3" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-auto">
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Total active time</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold tracking-tight">126h 58m</span>
                  <div className="flex items-center text-[10px] font-bold text-green-500">
                    <TrendingUp size={12} className="mr-0.5" />
                    14%
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Total pause time</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold tracking-tight">9h 45m</span>
                  <div className="flex items-center text-[10px] font-bold text-red-500">
                    <TrendingDown size={12} className="mr-0.5" />
                    21%
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
