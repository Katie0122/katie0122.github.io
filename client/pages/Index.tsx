import { 
  PieChart,
  ShoppingBag, 
  Folder, 
  Users,
  Menu,
  Star,
  Search,
  Sun,
  Bell,
  TrendingUp,
  MoreHorizontal
} from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#F5F5F6]">
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-[220px] bg-white/50 backdrop-blur-sm flex flex-col justify-between p-4">
          <div className="space-y-2">
            {/* Logo */}
            <div className="px-3 pb-3">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M27.2 11.2C29.851 11.2 32 13.349 32 16C32 18.6509 29.851 20.8 27.2 20.8L4.8 20.8C2.14903 20.8 0 18.6509 0 16C0 13.349 2.14903 11.2 4.8 11.2L27.2 11.2Z" fill="#007AFF"/>
                <path d="M11.2002 4.8C11.2002 2.14903 13.3492 0 16.0002 0C18.6512 0 20.8002 2.14903 20.8002 4.8V27.2C20.8002 29.851 18.6512 32 16.0002 32C13.3492 32 11.2002 29.851 11.2002 27.2V4.8Z" fill="#007AFF"/>
                <path d="M27.3143 20.5261C29.1889 22.4007 29.1889 25.44 27.3143 27.3146C25.4398 29.1892 22.4005 29.1892 20.5259 27.3146L4.68621 11.4749C2.81163 9.60031 2.81163 6.56103 4.68621 4.68645C6.56078 2.81187 9.60007 2.81187 11.4746 4.68645L27.3143 20.5261Z" fill="#007AFF"/>
                <path d="M20.5259 4.68645C22.4005 2.81187 25.4398 2.81187 27.3143 4.68645C29.1889 6.56103 29.1889 9.60031 27.3143 11.4749L11.4746 27.3146C9.60007 29.1892 6.56078 29.1892 4.68621 27.3146C2.81163 25.44 2.81163 22.4007 4.68621 20.5261L20.5259 4.68645Z" fill="#007AFF"/>
              </svg>
            </div>

            {/* Navigation Items */}
            <NavItem icon={<PieChart className="w-6 h-6" />} label="个人信息" />
            <NavItem icon={<ShoppingBag className="w-6 h-6" />} label="学习中心" active />
            <NavItem icon={<Folder className="w-6 h-6" />} label="文件夹" />
            <NavItem icon={<Users className="w-6 h-6" />} label="我的团队" />
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 px-3 py-2">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/3ac6f866b7ba968943691d0dd60133b99b22ede7?width=64" 
              alt="User"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm">ByeWind</span>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 overflow-auto">
          {/* Header */}
          <header className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                <button className="p-2 rounded-2xl hover:bg-black/5 transition">
                  <Menu className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-2xl hover:bg-black/5 transition">
                  <Star className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-1 ml-4">
                <button className="px-4 py-1 text-sm text-black/40">首页</button>
                <span className="text-black/10">/</span>
                <button className="px-4 py-1 text-sm">学情分析</button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-black/5 rounded-xl">
                <Search className="w-4 h-4 text-black/20" />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="bg-transparent text-sm outline-none placeholder:text-black/20 w-32"
                />
              </div>
              
              <div className="flex gap-1">
                <button className="p-2 rounded-2xl hover:bg-black/5 transition">
                  <Sun className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-2xl hover:bg-black/5 transition">
                  <Bell className="w-5 h-5" />
                </button>
              </div>
            </div>
          </header>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <StatsCard 
              title="今日学习" 
              value="2" 
              unit="篇"
              variant="blue"
              showIcon
            />
            <StatsCard 
              title="累计学习" 
              value="13" 
              unit="篇"
              variant="black"
            />
            <StatsCard 
              title="今日测试" 
              value="1" 
              unit="项"
              variant="blue"
              showIcon
            />
            <StatsCard 
              title="累计测试" 
              value="5" 
              unit="项"
              variant="black"
              showIcon
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="col-span-2">
              <ChartBlock />
            </div>
            <div className="col-span-1">
              <BarChartBlock />
            </div>
          </div>

          {/* Radar Charts */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <RadarBlock title="学习偏好" color="blue" />
            <RadarBlock title="技能评估" color="green" />
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-2 gap-4">
            <DesignPortfolio />
            <TestHistory />
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-3 rounded-2xl transition-colors ${
      active ? 'bg-black/5' : 'hover:bg-black/5'
    }`}>
      {icon}
      <span className="text-sm">{label}</span>
    </button>
  );
}

function StatsCard({ title, value, unit, variant, showIcon = false }: { 
  title: string; 
  value: string; 
  unit: string; 
  variant: 'blue' | 'black';
  showIcon?: boolean;
}) {
  const bgColor = variant === 'blue' ? 'bg-[#007AFF]' : 'bg-black';

  return (
    <div className={`${bgColor} text-white rounded-3xl p-5 flex flex-col gap-2 shadow-sm`}>
      <div className="flex items-center justify-between">
        <span className="text-base">{title}</span>
        {showIcon && (
          <div className="bg-white/20 rounded-full p-1.5">
            <TrendingUp className="w-5 h-5" />
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold">{value}</span>
        <span className="text-base">{unit}</span>
      </div>
    </div>
  );
}

function ChartBlock() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-6">
          <h3 className="text-lg font-semibold text-[#AF52DE]">测试累计</h3>
          <h3 className="text-lg text-black/40">知识累计</h3>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-black/5 rounded-2xl text-sm flex items-center gap-2">
            Week
            <svg className="w-5 h-5 text-black/40" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
          </button>
          <button className="p-2 bg-black/5 rounded-2xl">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="h-56 flex items-center justify-center text-black/20 text-sm">
        <svg width="100%" height="100%" viewBox="0 0 500 200" className="text-[#AF52DE]/20">
          <path d="M10 180 L50 160 L100 140 L150 120 L200 100 L250 80 L300 100 L350 120 L400 140 L450 160 L490 180" 
                stroke="#AF52DE" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
          <circle cx="250" cy="80" r="3" fill="#AF52DE"/>
        </svg>
      </div>
    </div>
  );
}

function BarChartBlock() {
  const bars = [
    { height: 50 },
    { height: 87 },
    { height: 62 },
    { height: 100 },
    { height: 75, highlight: true },
    { height: 37 },
  ];

  const labels = ['参数建模', '3D打印', '线控底盘', '仿真模拟', '教育小车', '网页前端'];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm relative h-[360px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#007AFF]">学习偏好</h3>
        <button className="p-2 bg-black/5 rounded-2xl">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      
      <div className="flex-1 flex items-end justify-around gap-2 relative">
        {bars.map((bar, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <div 
              className={`w-full max-w-[48px] rounded-[16px] transition-all ${
                bar.highlight 
                  ? 'bg-[#007AFF] shadow-md' 
                  : 'bg-black/5'
              }`}
              style={{ height: `${Math.max(bar.height, 10)}%` }}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-1 text-xs text-center text-black/60 mt-4">
        {labels.map((label, i) => (
          <div key={i}>{label}</div>
        ))}
      </div>

      <div className="absolute top-20 right-8 bg-black text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
        243K
      </div>
    </div>
  );
}

function RadarBlock({ title, color }: { title: string; color: 'blue' | 'green' }) {
  const colorClass = color === 'green' ? 'text-[#34C759]' : 'text-[#007AFF]';
  
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-lg font-semibold ${colorClass}`}>{title}</h3>
        <button className="p-2 bg-black/5 rounded-2xl">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      <div className="h-48 flex items-center justify-center text-black/20 text-sm">
        Radar chart
      </div>
    </div>
  );
}

function DesignPortfolio() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#FF3B30]">我的设计</h3>
        <button className="p-2 bg-black/5 rounded-2xl">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      <div className="space-y-4">
        {[
          { bg: 'from-blue-400 to-blue-600' },
          { bg: 'from-green-400 to-green-600' }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-black/[0.02] rounded-2xl">
            <div className={`w-20 h-[60px] bg-gradient-to-br ${item.bg} rounded-xl flex-shrink-0`} />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm">名称</div>
              <div className="text-xs text-black/60">2025/5/01</div>
            </div>
            <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center text-black/20 text-xs bg-black/5 rounded-lg">
              图表
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestHistory() {
  const tests = [
    { name: '结构设计', date: 'Jun 24, 2025', status: '进行中', statusColor: 'bg-[#AF52DE]', textColor: 'text-white' },
    { name: '前后端', date: 'Mar 10, 2025', status: '已完成', statusColor: 'bg-[#34C759]', textColor: 'text-white' },
    { name: '感知方案', date: 'Nov 10, 2025', status: '已完成', statusColor: 'bg-[#34C759]', textColor: 'text-white' },
    { name: '结构设计工艺', date: 'Dec 20, 2025', status: '已完成', statusColor: 'bg-[#34C759]', textColor: 'text-white' },
    { name: '主控实现', date: 'Jul 25, 2025', status: '已工作', statusColor: 'bg-black/10', textColor: 'text-black/60' },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#00C7BE]">历史测试</h3>
        <button className="p-2 bg-black/5 rounded-2xl">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      
      <div className="space-y-2">
        <div className="grid grid-cols-3 pb-3 border-b border-black/10">
          <div className="font-semibold text-xs">内容</div>
          <div className="font-semibold text-xs text-center">日期</div>
          <div className="font-semibold text-xs text-right">状态</div>
        </div>
        
        {tests.map((test, i) => (
          <div key={i} className="grid grid-cols-3 py-3 items-center text-xs">
            <div className="text-black/80">{test.name}</div>
            <div className="text-black/60 text-center">{test.date}</div>
            <div className="flex justify-end">
              <span 
                className={`px-3 py-1 rounded-xl text-xs font-medium ${test.statusColor} ${test.textColor}`}
              >
                {test.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
