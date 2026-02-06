import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, Menu, X, ArrowRight, ChevronRight, Activity, Target, BookOpen, Bell, Search, Filter, Download, Star, Calendar, Clock, Globe, Calculator, Zap, Shield, DollarSign } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [watchlist, setWatchlist] = useState(['RELIANCE', 'TCS', 'INFY']);
  const [searchQuery, setSearchQuery] = useState('');
  const [timeframe, setTimeframe] = useState('1D');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const indices = [
    { name: 'NIFTY 50', value: 23456.78, change: 234.56, percent: 1.01, trend: 'up' },
    { name: 'SENSEX', value: 77234.56, change: 456.78, percent: 0.59, trend: 'up' },
    { name: 'BANK NIFTY', value: 51234.90, change: -123.45, percent: -0.24, trend: 'down' },
    { name: 'NIFTY IT', value: 34567.89, change: 345.67, percent: 1.01, trend: 'up' }
  ];

  const stocks = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2845.50, change: 2.34, volume: '5.2M', marketCap: '19.2T', pe: 28.5, sector: 'Energy' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 4123.20, change: 1.89, volume: '2.1M', marketCap: '15.1T', pe: 32.1, sector: 'IT' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1678.90, change: -0.45, volume: '8.3M', marketCap: '12.8T', pe: 18.9, sector: 'Finance' },
    { symbol: 'INFY', name: 'Infosys', price: 1890.30, change: 3.12, volume: '4.5M', marketCap: '7.9T', pe: 29.3, sector: 'IT' },
    { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1234.50, change: 1.56, volume: '6.7M', marketCap: '8.6T', pe: 17.2, sector: 'Finance' },
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1567.80, change: 2.21, volume: '3.2M', marketCap: '9.1T', pe: 45.6, sector: 'Telecom' },
    { symbol: 'ITC', name: 'ITC Limited', price: 456.70, change: 0.89, volume: '9.1M', marketCap: '5.7T', pe: 26.8, sector: 'FMCG' },
    { symbol: 'SBIN', name: 'State Bank of India', price: 789.20, change: -0.67, volume: '11.2M', marketCap: '7.0T', pe: 12.3, sector: 'Finance' }
  ];

  const priceData = [
    { time: '09:15', price: 2800 },
    { time: '10:00', price: 2815 },
    { time: '11:00', price: 2810 },
    { time: '12:00', price: 2825 },
    { time: '13:00', price: 2830 },
    { time: '14:00', price: 2840 },
    { time: '15:00', price: 2845 }
  ];

  const sectorData = [
    { name: 'IT', value: 28, color: '#3b82f6' },
    { name: 'Finance', value: 25, color: '#06b6d4' },
    { name: 'Energy', value: 18, color: '#8b5cf6' },
    { name: 'FMCG', value: 12, color: '#10b981' },
    { name: 'Pharma', value: 10, color: '#f59e0b' },
    { name: 'Auto', value: 7, color: '#ef4444' }
  ];

  const topGainers = stocks.filter(s => s.change > 0).sort((a, b) => b.change - a.change).slice(0, 5);
  const topLosers = stocks.filter(s => s.change < 0).sort((a, b) => a.change - b.change).slice(0, 3);

  const news = [
    { title: 'RBI keeps repo rate unchanged at 6.5%', time: '2 hours ago', sentiment: 'neutral' },
    { title: 'IT sector sees strong quarterly earnings', time: '4 hours ago', sentiment: 'positive' },
    { title: 'FIIs turn net buyers after 3 months', time: '6 hours ago', sentiment: 'positive' },
    { title: 'Oil prices surge on supply concerns', time: '8 hours ago', sentiment: 'negative' }
  ];

  const mutualFunds = [
    { name: 'Tata Nifty Midcap 150 Momentum 50', nav: 18.18, change: 0.69, aum: '1,060 Cr', returns1y: 1.94, returns3y: 23.40 },
    { name: 'Kotak Nifty Midcap 150 Momentum 50', nav: 9.47, change: 0.52, aum: '306 Cr', returns1y: 2.15, returns3y: 22.80 },
    { name: 'Parag Parikh Flexi Cap', nav: 76.45, change: 1.23, aum: '65,234 Cr', returns1y: 18.56, returns3y: 28.90 },
    { name: 'Axis Bluechip Fund', nav: 52.89, change: 0.87, aum: '42,567 Cr', returns1y: 15.34, returns3y: 24.12 }
  ];

  const upcomingEvents = [
    { date: 'Feb 10', event: 'TCS Q4 Results', type: 'earnings' },
    { date: 'Feb 12', event: 'Infosys Dividend', type: 'dividend' },
    { date: 'Feb 15', event: 'Budget Session', type: 'policy' },
    { date: 'Feb 18', event: 'RBI MPC Meeting', type: 'policy' }
  ];

  const toggleWatchlist = (symbol) => {
    setWatchlist(prev => 
      prev.includes(symbol) ? prev.filter(s => s !== symbol) : [...prev, symbol]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Top Header */}
      <div className="bg-slate-900/95 backdrop-blur-md border-b border-blue-500/20 px-4 py-2">
        <div className="max-w-full mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-400">
              <Clock className="w-4 h-4" />
              <span>{currentTime.toLocaleTimeString('en-IN')}</span>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              {indices.slice(0, 3).map((index, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <span className="text-gray-400 text-xs">{index.name}</span>
                  <span className="text-white font-semibold">{index.value.toLocaleString()}</span>
                  <span className={`text-xs font-semibold ${index.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                    {index.change > 0 ? '+' : ''}{index.change.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="w-4 h-4 text-gray-400 hover:text-cyan-400 cursor-pointer" />
            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-1.5 rounded-lg text-xs font-semibold">
              Upgrade Pro
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-slate-900/95 backdrop-blur-md border-b border-blue-500/20 sticky top-0 z-50">
        <div className="max-w-full mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">
                  Stock<span className="text-cyan-400">Sense</span>
                </span>
              </div>
              
              <div className="hidden lg:flex items-center space-x-1">
                {['overview', 'stocks', 'mutual-funds', 'tools'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                      activeTab === tab
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {tab.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center bg-slate-800 rounded-lg px-4 py-2 border border-slate-700">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search stocks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-white outline-none w-48"
                />
              </div>
              
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-full mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            {/* Watchlist */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Watchlist</span>
                </h3>
              </div>
              
              <div className="space-y-3">
                {stocks.filter(s => watchlist.includes(s.symbol)).map((stock) => (
                  <div key={stock.symbol} className="bg-slate-800/50 rounded-lg p-3 hover:bg-slate-800 transition-all cursor-pointer">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-semibold text-sm">{stock.symbol}</span>
                      <button
                        onClick={() => toggleWatchlist(stock.symbol)}
                        className="text-yellow-400"
                      >
                        <Star className="w-4 h-4 fill-yellow-400" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold">₹{stock.price}</span>
                      <span className={`text-sm font-semibold ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Breadth */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-bold text-white mb-4">Market Breadth</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Advances</span>
                  <span className="text-green-400 font-bold">1,245</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Declines</span>
                  <span className="text-red-400 font-bold">856</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Unchanged</span>
                  <span className="text-gray-400 font-bold">123</span>
                </div>
                <div className="pt-3 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">A/D Ratio</span>
                    <span className="text-cyan-400 font-bold">1.45</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-cyan-500 h-2 rounded-full" style={{width: '59%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Events */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <span>Upcoming Events</span>
              </h3>
              <div className="space-y-3">
                {upcomingEvents.map((event, idx) => (
                  <div key={idx} className="bg-slate-800/50 rounded-lg p-3">
                    <div className="text-cyan-400 text-xs font-semibold mb-1">{event.date}</div>
                    <div className="text-white text-sm">{event.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-12 lg:col-span-6 space-y-6">
            {/* Price Chart */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">RELIANCE</h2>
                  <p className="text-gray-400 text-sm">Reliance Industries Ltd.</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">₹2,845.50</div>
                  <div className="text-green-400 font-semibold flex items-center justify-end space-x-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>+66.50 (+2.34%)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 mb-4">
                {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                      timeframe === tf
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={priceData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="price" stroke="#06b6d4" fillOpacity={1} fill="url(#colorPrice)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Sector Chart */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-bold text-white mb-4">Sector Performance</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={90}
                    dataKey="value"
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Top Movers */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <span>Top Gainers</span>
                </h3>
                <div className="space-y-3">
                  {topGainers.map((stock) => (
                    <div key={stock.symbol} className="flex justify-between bg-slate-800/50 rounded-lg p-3">
                      <div>
                        <div className="text-white font-semibold text-sm">{stock.symbol}</div>
                        <div className="text-gray-400 text-xs">{stock.sector}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-bold text-sm">₹{stock.price}</div>
                        <div className="text-green-400 font-semibold text-xs">+{stock.change.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                  <TrendingDown className="w-5 h-5 text-red-400" />
                  <span>Top Losers</span>
                </h3>
                <div className="space-y-3">
                  {topLosers.map((stock) => (
                    <div key={stock.symbol} className="flex justify-between bg-slate-800/50 rounded-lg p-3">
                      <div>
                        <div className="text-white font-semibold text-sm">{stock.symbol}</div>
                        <div className="text-gray-400 text-xs">{stock.sector}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-bold text-sm">₹{stock.price}</div>
                        <div className="text-red-400 font-semibold text-xs">{stock.change.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mutual Funds */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-bold text-white mb-4">Top Mutual Funds</h3>
              <div className="space-y-3">
                {mutualFunds.map((fund, idx) => (
                  <div key={idx} className="bg-slate-800/50 rounded-lg p-4 hover:bg-slate-800 transition-all">
                    <div className="flex justify-between mb-2">
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm mb-1">{fund.name}</div>
                        <div className="text-gray-400 text-xs">AUM: ₹{fund.aum}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-bold">₹{fund.nav}</div>
                        <div className="text-green-400 text-xs">+{fund.change}%</div>
                      </div>
                    </div>
                    <div className="flex space-x-4 text-xs">
                      <div>
                        <span className="text-gray-400">1Y: </span>
                        <span className="text-green-400">{fund.returns1y}%</span>
                      </div>
                      <div>
                        <span className="text-gray-400">3Y: </span>
                        <span className="text-green-400">{fund.returns3y}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            {/* News */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <Globe className="w-5 h-5 text-cyan-400" />
                <span>Market News</span>
              </h3>
              <div className="space-y-4">
                {news.map((item, idx) => (
                  <div key={idx} className="border-b border-slate-800 pb-3 last:border-0">
                    <div className="flex items-start space-x-2">
                      <div className={`mt-1 w-2 h-2 rounded-full ${
                        item.sentiment === 'positive' ? 'bg-green-400' :
                        item.sentiment === 'negative' ? 'bg-red-400' : 'bg-gray-400'
                      }`}></div>
                      <div>
                        <p className="text-white text-sm mb-1">{item.title}</p>
                        <p className="text-gray-400 text-xs">{item.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-bold text-white mb-4">Quick Tools</h3>
              <div className="space-y-3">
                <button className="w-full bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-lg text-left transition-all flex items-center space-x-3">
                  <Calculator className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-sm">SIP Calculator</div>
                    <div className="text-gray-400 text-xs">Plan investments</div>
                  </div>
                </button>
                <button className="w-full bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-lg text-left transition-all flex items-center space-x-3">
                  <Target className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-sm">Portfolio Analyzer</div>
                    <div className="text-gray-400 text-xs">Optimize holdings</div>
                  </div>
                </button>
                <button className="w-full bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-lg text-left transition-all flex items-center space-x-3">
                  <Target className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-sm">Stock Screener</div>
                    <div className="text-gray-400 text-xs">Find best stocks</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Market Status */}
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Market Status</h3>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-90">NSE</span>
                  <span className="font-semibold">Open</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">BSE</span>
                  <span className="font-semibold">Open</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="text-xs opacity-90 mb-2">Today's Volume</div>
                <div className="text-2xl font-bold">₹45,678 Cr</div>
              </div>
            </div>

            {/* Premium CTA */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
              <Zap className="w-6 h-6 mb-3" />
              <h3 className="text-lg font-bold mb-2">Go Premium</h3>
              <p className="text-sm opacity-90 mb-4">
                Unlock advanced tools and real-time insights
              </p>
              <button className="w-full bg-white text-purple-600 py-3 rounded-lg font-bold">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>

        {/* All Stocks Table */}
        <div className="mt-6 bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">All Stocks</h3>
            <div className="flex space-x-3">
              <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left text-gray-400 font-semibold py-3 px-4">Symbol</th>
                  <th className="text-left text-gray-400 font-semibold py-3 px-4">Name</th>
                  <th className="text-right text-gray-400 font-semibold py-3 px-4">Price</th>
                  <th className="text-right text-gray-400 font-semibold py-3 px-4">Change</th>
                  <th className="text-right text-gray-400 font-semibold py-3 px-4">Volume</th>
                  <th className="text-right text-gray-400 font-semibold py-3 px-4">P/E</th>
                  <th className="text-center text-gray-400 font-semibold py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((stock) => (
                  <tr key={stock.symbol} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button onClick={() => toggleWatchlist(stock.symbol)}>
                          <Star className={`w-4 h-4 ${watchlist.includes(stock.symbol) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                        </button>
                        <span className="text-white font-semibold">{stock.symbol}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-white text-sm">{stock.name}</div>
                      <div className="text-gray-400 text-xs">{stock.sector}</div>
                    </td>
                    <td className="py-4 px-4 text-right text-white font-semibold">₹{stock.price}</td>
                    <td className="py-4 px-4 text-right">
                      <span className={`font-semibold ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-gray-400">{stock.volume}</td>
                    <td className="py-4 px-4 text-right text-gray-400">{stock.pe}</td>
                    <td className="py-4 px-4 text-center">
                      <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-lg text-xs font-semibold">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;