import React, { useState, useEffect, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart,
  ReferenceLine
} from 'recharts';
import { 
  LayoutDashboard, TrendingUp, UploadCloud, PieChart, 
  Settings, Bell, Search, Menu, X, FileText, CheckCircle, 
  AlertCircle, ArrowUpRight, ArrowDownRight, DollarSign, Activity 
} from 'lucide-react';

// --- DATOS INICIALES (Basados en Base_Limpia.csv y Dashboard_Pro.csv) ---
// Total 2024: ~396k, 2025: ~364k (Caída), 2026: ~408k (Recuperación)
const INITIAL_DATA_YEARLY = [
  { name: '2024', total: 396960, profit: 86185, efficiency: 88, growth: 0 },
  { name: '2025', total: 364412, profit: 82294, efficiency: 76, growth: -8.20 },
  { name: '2026', total: 407880, profit: 94400, efficiency: 95, growth: 11.93 },
];

const INITIAL_DATA_CATEGORY = [
  { name: 'Liverpool Apparel', y2024: 86185, y2025: 82294, y2026: 94400 },
  { name: 'Casual', y2024: 29885, y2025: 48494, y2026: 54000 },
  { name: 'Tailored', y2024: 44500, y2025: 22000, y2026: 24000 },
  { name: 'Dress Pants', y2024: 11800, y2025: 9300, y2026: 9500 },
  { name: 'Accessories', y2024: 35395, y2025: 31700, y2026: 35000 },
  { name: 'Ties', y2024: 23900, y2025: 19900, y2026: 22000 },
];

// --- COMPONENTES AUXILIARES ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-100 p-6 ${className}`}>
    {children}
  </div>
);
Card.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};

const StatCard = ({ title, value, trend, trendValue, icon: Icon, bgColor = 'bg-indigo-500', iconColor = 'text-indigo-500' }) => (
  <Card>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${bgColor} bg-opacity-10`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      {trend === 'up' ? (
        <span className="text-emerald-500 flex items-center font-medium">
          <ArrowUpRight className="w-4 h-4 mr-1" /> {trendValue}
        </span>
      ) : (
        <span className="text-rose-500 flex items-center font-medium">
          <ArrowDownRight className="w-4 h-4 mr-1" /> {trendValue}
        </span>
      )}
      <span className="text-slate-400 ml-2">vs año anterior</span>
    </div>
  </Card>
);
StatCard.propTypes = {
  title: PropTypes.string,
  value: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down']),
  trendValue: PropTypes.string,
  icon: PropTypes.elementType,
  bgColor: PropTypes.string,
  iconColor: PropTypes.string,
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 text-white p-3 rounded-lg shadow-xl border border-slate-700">
        <p className="font-bold mb-2 border-b border-slate-600 pb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
            <span className="capitalize">{entry.name}:</span>
            <span className="font-mono font-medium">
              ${new Intl.NumberFormat('es-MX').format(entry.value)}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};
CustomTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.array,
  label: PropTypes.string,
};
const CustomTooltipMemo = React.memo(CustomTooltip);

// --- VISTAS PRINCIPALES ---

const DashboardHome = ({ data, categoryData }) => {
  return (
    <div className="space-y-6 animation-fade-in">
      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Presupuesto Total (2026 Proy)" 
          value="$407,880" 
          trend="up" 
          trendValue="+11.93%" 
          icon={DollarSign} 
          bgColor="bg-indigo-500" 
          iconColor="text-indigo-500"
        />
        <StatCard 
          title="Crecimiento Neto" 
          value="$43,468" 
          trend="up" 
          trendValue="Recuperación" 
          icon={TrendingUp} 
          bgColor="bg-emerald-500" 
          iconColor="text-emerald-500"
        />
        <StatCard 
          title="Eficiencia Operativa" 
          value="95.4%" 
          trend="up" 
          trendValue="+2.1%" 
          icon={Activity} 
          bgColor="bg-blue-500" 
          iconColor="text-blue-500"
        />
        <StatCard 
          title="Categoría Líder" 
          value="Apparel" 
          trend="down" 
          trendValue="-0.5% Share" 
          icon={PieChart} 
          bgColor="bg-purple-500" 
          iconColor="text-purple-500"
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart - Takes 2/3 width */}
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Tendencia de Recuperación (Curva V)</h3>
              <p className="text-sm text-slate-500">Comparativo histórico y proyección 2024-2026</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg p-2 outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Vista Anual</option>
              <option>Vista Trimestral</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip content={<CustomTooltipMemo />} />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorTotal)" 
                  name="Presupuesto"
                />
                <ReferenceLine x="2025" stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: 'Punto de Inflexión', fill: '#ef4444', fontSize: 12 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Breakdown Chart - Takes 1/3 width */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Mix por Categoría</h3>
            <p className="text-sm text-slate-500">Distribución 2026</p>
          </div>
          <div className="h-80 w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={categoryData} margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0"/>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 11, fill: '#64748b'}} interval={0}/>
                <Tooltip cursor={{fill: 'transparent'}} content={<CustomTooltipMemo />} />
                <Bar dataKey="y2026" name="2026" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
                <Bar dataKey="y2025" name="2025" fill="#cbd5e1" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Category Performance Table */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Detalle de Desempeño por Unidad</h3>
          <button className="text-indigo-600 text-sm font-medium hover:text-indigo-800">Exportar Reporte</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
              <tr>
                <th className="px-6 py-3">Categoría</th>
                <th className="px-6 py-3 text-right">2024 (Real)</th>
                <th className="px-6 py-3 text-right">2025 (Fcst)</th>
                <th className="px-6 py-3 text-right">2026 (Plan)</th>
                <th className="px-6 py-3 text-center">Trend</th>
                <th className="px-6 py-3 text-right">Var %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categoryData.map((item) => {
                const varPct = item.y2025 ? `${(((item.y2026 - item.y2025) / item.y2025) * 100).toFixed(1)}%` : '—';
                return (
                <tr key={item.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{item.name}</td>
                  <td className="px-6 py-4 text-right">${item.y2024.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right text-slate-500">${item.y2025.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-bold text-indigo-600">${item.y2026.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center">
                      {item.y2026 > item.y2025 ? 
                        <ArrowUpRight className="w-4 h-4 text-emerald-500" /> : 
                        <ArrowDownRight className="w-4 h-4 text-rose-500" />
                      }
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {varPct}
                  </td>
                </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
DashboardHome.propTypes = {
  data: PropTypes.array,
  categoryData: PropTypes.array,
};

const PredictionModule = ({ data }) => {
  return (
    <div className="space-y-6 animation-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center bg-indigo-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Previsión Estratégica 2026</h2>
          <p className="text-indigo-200 max-w-xl">
            El análisis predictivo sugiere una recuperación robusta en forma de V, impulsada principalmente por el segmento "Liverpool Apparel" y la recuperación de "Casual".
          </p>
        </div>
        <div className="relative z-10 mt-4 md:mt-0 text-right">
          <p className="text-sm text-indigo-300">Confianza del Modelo</p>
          <p className="text-4xl font-bold text-emerald-400">98.2%</p>
        </div>
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <Card>
        <div className="mb-8">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Análisis de Brecha y Recuperación</h3>
          <p className="text-sm text-slate-500">Visualización detallada de la curva de recuperación post-2025.</p>
        </div>
        
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" scale="point" padding={{ left: 50, right: 50 }} tick={{fill: '#64748b'}} tickLine={false} axisLine={false} />
              <YAxis tick={{fill: '#64748b'}} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
              <Tooltip content={<CustomTooltipMemo />} />
              <Legend />
              <Area type="monotone" dataKey="total" fill="#e0e7ff" stroke="#6366f1" strokeWidth={3} name="Tendencia General" />
              <Bar dataKey="profit" barSize={40} fill="#4f46e5" radius={[4, 4, 0, 0]} name="Beneficio Neto" />
              <Line type="monotone" dataKey="efficiency" stroke="#10b981" strokeWidth={2} dot={{r: 6}} name="Índice de Eficiencia" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-emerald-500">
          <h4 className="font-bold text-slate-800 mb-2">Escenario Optimista</h4>
          <p className="text-sm text-slate-600 mb-4">
            Si la categoría "Tailored" recupera el nivel de 2024, el presupuesto total podría exceder los $420k.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-1">
            <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
          <span className="text-xs text-slate-400">Probabilidad: Alta</span>
        </Card>
        
        <Card className="border-l-4 border-l-amber-500">
          <h4 className="font-bold text-slate-800 mb-2">Riesgo de Cadena de Suministro</h4>
          <p className="text-sm text-slate-600 mb-4">
            Posible impacto en "Dress Pants" debido a volatilidad de costos de materia prima en Q1 2026.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-1">
            <div className="bg-amber-500 h-2 rounded-full" style={{ width: '35%' }}></div>
          </div>
          <span className="text-xs text-slate-400">Probabilidad: Baja-Media</span>
        </Card>
      </div>
    </div>
  );
};
PredictionModule.propTypes = {
  data: PropTypes.array,
};

const DataCenter = ({ onDataUpdate }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer && e.dataTransfer.files ? e.dataTransfer.files : null;
    simulateUpload(files && files[0]);
  };

  const handleClickTrigger = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) simulateUpload(file);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClickTrigger();
    }
  };

  const simulateUpload = (file) => {
    setUploadStatus('uploading');
    
    // Simulate network delay
    setTimeout(() => {
      setUploadStatus('success');
      onDataUpdate(); // Trigger data refresh in parent
      
      // Reset after showing success
      setTimeout(() => {
        setUploadStatus('idle');
      }, 3000);
    }, 2000);
  };

  return (
    <div className="space-y-6 animation-fade-in max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Centro de Carga de Datos</h2>
        <p className="text-slate-500">Actualiza las previsiones del modelo ingentando nuevos datasets CSV o JSON.</p>
      </div>

      <Card className={`
        border-2 border-dashed transition-all duration-300 min-h-[400px] flex flex-col items-center justify-center cursor-pointer relative overflow-hidden
        ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-300 hover:bg-slate-50'}
      `}>
        {/* Invisible file input trigger */}
        <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.json" className="sr-only" onChange={handleFileChange} />
        <div 
          className="absolute inset-0 z-10" 
          onDragOver={handleDragOver} 
          onDragLeave={handleDragLeave} 
          onDrop={handleDrop}
          onClick={handleClickTrigger}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label="Subir archivo de datos"
        />

        {uploadStatus === 'idle' && (
          <>
            <div className="bg-indigo-100 p-6 rounded-full mb-6">
              <UploadCloud className="w-12 h-12 text-indigo-600" />
            </div>
            <h3 className="text-xl font-medium text-slate-800 mb-2">Arrastra tus archivos aquí</h3>
            <p className="text-slate-500 mb-6 text-center max-w-md">
              Soporta archivos .CSV, .XLSX de los reportes "Base_Limpia" y "Dashboard_Pro". Máximo 50MB.
            </p>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors" onClick={handleClickTrigger}>
              Explorar Archivos
            </button>
          </>
        )}

        {uploadStatus === 'uploading' && (
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-6 mx-auto"></div>
            <h3 className="text-lg font-medium text-slate-800">Procesando Dataset...</h3>
            <p className="text-slate-500 text-sm mt-2">Normalizando categorías y recalculando la curva V...</p>
          </div>
        )}

        {uploadStatus === 'success' && (
          <div className="text-center animate-bounce-short">
            <div className="bg-emerald-100 p-4 rounded-full mb-4 mx-auto w-20 h-20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-emerald-600 mb-2">¡Carga Exitosa!</h3>
            <p className="text-slate-600">El dashboard ha sido actualizado con los nuevos parámetros.</p>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-slate-200">
          <FileText className="text-slate-400" />
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-700">Budget_v2.csv</p>
            <p className="text-xs text-slate-400">2.4 MB • Hace 2 días</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-slate-200">
          <FileText className="text-slate-400" />
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-700">Forecast_Q3.xlsx</p>
            <p className="text-xs text-slate-400">1.1 MB • Hace 5 días</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-slate-200 opacity-60">
          <FileText className="text-slate-400" />
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-700">Data_2023_Hist.csv</p>
            <p className="text-xs text-slate-400">Archivado</p>
          </div>
        </div>
      </div>
    </div>
  );
};
DataCenter.propTypes = {
  onDataUpdate: PropTypes.func,
};

// --- ESTRUCTURA PRINCIPAL DE LA APP ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // State for data to allow simulation of updates
  const [yearlyData, setYearlyData] = useState(INITIAL_DATA_YEARLY);
  const [catData, setCatData] = useState(INITIAL_DATA_CATEGORY);

  // Function to simulate data changes slightly to show interactivity
  const refreshData = useCallback(() => {
    const variance = () => 1 + (Math.random() * 0.1 - 0.05); // +/- 5% change
    
    setYearlyData(prev => prev.map(item => ({
      ...item,
      total: Math.round(item.total * variance()),
      profit: Math.round(item.profit * variance())
    })));

    setCatData(prev => prev.map(item => ({
      ...item,
      y2026: Math.round(item.y2026 * variance())
    })));
  }, []);

  // Main content switcher
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome data={yearlyData} categoryData={catData} />;
      case 'prediction':
        return <PredictionModule data={yearlyData} />;
      case 'data-center':
        return <DataCenter onDataUpdate={refreshData} />;
      default:
        return <DashboardHome data={yearlyData} categoryData={catData} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside 
        className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col shadow-2xl z-20`}
      >
        <div className="h-16 flex items-center justify-center border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-white text-xl">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-lg">B</span>
            </div>
            {sidebarOpen && <span className="tracking-tight">Budget<span className="text-indigo-400">Pro</span></span>}
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2">
          <NavItem 
            icon={LayoutDashboard} 
            label="Resumen Ejecutivo" 
            isActive={activeTab === 'dashboard'} 
            isOpen={sidebarOpen}
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={TrendingUp} 
            label="Previsión 2026" 
            isActive={activeTab === 'prediction'} 
            isOpen={sidebarOpen}
            onClick={() => setActiveTab('prediction')} 
          />
          <NavItem 
            icon={UploadCloud} 
            label="Centro de Datos" 
            isActive={activeTab === 'data-center'} 
            isOpen={sidebarOpen}
            onClick={() => setActiveTab('data-center')} 
          />
          <div className="pt-6 pb-2">
            <div className="border-t border-slate-800 mb-4"></div>
            <NavItem icon={PieChart} label="Reportes" isOpen={sidebarOpen} />
            <NavItem icon={Settings} label="Configuración" isOpen={sidebarOpen} />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center justify-center w-full p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10">
          <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-96">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Buscar métrica, categoría o año..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-700"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-800">Admin User</p>
                <p className="text-xs text-slate-500">Director Financiero</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-indigo-200 flex items-center justify-center text-indigo-700 font-bold">
                AU
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-8 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto">
            
            {/* Page Title */}
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  {activeTab === 'dashboard' && 'Resumen Ejecutivo'}
                  {activeTab === 'prediction' && 'Simulación de Escenarios'}
                  {activeTab === 'data-center' && 'Gestión de Datos'}
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                  Última actualización: {new Date().toLocaleDateString()}
                </p>
              </div>
              {activeTab === 'dashboard' && (
                 <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
                   <ArrowDownRight className="w-4 h-4" />
                   Descargar PDF
                 </button>
              )}
            </div>

            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

// Nav Item Helper Component
const NavItem = React.memo(({ icon: Icon, label, isActive, onClick, isOpen }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center w-full p-3 rounded-lg transition-all duration-200 group
      ${isActive 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }
      ${!isOpen && 'justify-center'}
    `}
  >
    <Icon className={`w-5 h-5 ${isOpen ? 'mr-3' : ''} ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
    {isOpen && <span className="font-medium text-sm">{label}</span>}
    
    {isOpen && isActive && (
      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-glow"></div>
    )}
  </button>
));
NavItem.propTypes = {
  icon: PropTypes.elementType,
  label: PropTypes.string,
  isActive: PropTypes.bool,
  onClick: PropTypes.func,
  isOpen: PropTypes.bool,
};
