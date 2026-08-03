import React, { useState, useEffect, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { 
  Home,
  Search,
  Filter,
  DollarSign,
  Calculator,
  Heart,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Send,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  Mail,
  CheckCircle,
  Info,
  Sparkles,
  X,
  Menu,
  TrendingUp,
  Share2,
  Sliders
} from 'lucide-react';

// --- INITIAL PROPERTY DATA WITH REALISTIC UNSPLASH URLS ---
const INITIAL_PROPERTIES = [
  {
    id: 1,
    title: 'Residencia de Lujo con Alberca',
    price: 8500000,
    type: 'Casa',
    status: 'Venta',
    location: 'Lomas de Chapultepec, CDMX',
    beds: 4,
    baths: 4.5,
    area: 420,
    parking: 3,
    description: 'Espectacular residencia de diseño contemporáneo con acabados premium en mármol y madera de ingeniería. Cuenta con una amplia sala a doble altura, cocina de diseñador equipada, jardín posterior con alberca climatizada, terraza techada con asador, cuarto de servicio y seguridad armada las 24 horas.',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Sofía Martínez',
      phone: '+52 55 1234 5678',
      email: 'sofia.martinez@inmoelite.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    featured: true
  },
  {
    id: 2,
    title: 'Penthouse Loft en Condesa',
    price: 5200000,
    type: 'Departamento',
    status: 'Venta',
    location: 'La Condesa, CDMX',
    beds: 2,
    baths: 2,
    area: 135,
    parking: 1,
    description: 'Increíble penthouse de estilo industrial neoyorquino en el corazón de la Condesa. Cuenta con techos de concreto aparente, ventanales de piso a techo con vista arbolada, balcón privado, cocina abierta y un roof garden compartido con jacuzzi y asadores.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Carlos Mendoza',
      phone: '+52 55 9876 5432',
      email: 'carlos.mendoza@inmoelite.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
    },
    featured: true
  },
  {
    id: 3,
    title: 'Casa Familiar en Valle de Bravo',
    price: 35000,
    type: 'Casa',
    status: 'Renta',
    location: 'Avándaro, Valle de Bravo',
    beds: 3,
    baths: 3,
    area: 280,
    parking: 2,
    description: 'Acogedora casa estilo rústico-moderno ideal para fines de semana en Valle de Bravo. Completamente amueblada, cuenta con chimenea de piedra en la sala, terraza con espectacular vista al bosque, jardín privado y jacuzzi exterior para disfrutar del clima templado.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Sofía Martínez',
      phone: '+52 55 1234 5678',
      email: 'sofia.martinez@inmoelite.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    featured: false
  },
  {
    id: 4,
    title: 'Moderno Loft Amueblado',
    price: 24000,
    type: 'Departamento',
    status: 'Renta',
    location: 'Roma Norte, CDMX',
    beds: 1,
    baths: 1.5,
    area: 85,
    parking: 1,
    description: 'Estiloso departamento de un nivel, ideal para profesionistas o parejas. Completamente equipado con electrodomésticos de alta gama, internet de alta velocidad incluido, área de lavado, terraza privada y acceso peatonal a restaurantes y cafeterías de la zona.',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Laura Ríos',
      phone: '+52 55 5432 1098',
      email: 'laura.rios@inmoelite.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    featured: false
  },
  {
    id: 5,
    title: 'Terreno Plano Residencial',
    price: 3200000,
    type: 'Terreno',
    status: 'Venta',
    location: 'Juriquilla, Querétaro',
    beds: 0,
    baths: 0,
    area: 500,
    parking: 0,
    description: 'Excelente oportunidad para constructores o familias que deseen diseñar su casa a la medida. Terreno regular completamente plano de 500m2 ubicado dentro de fraccionamiento privado de primer nivel con casa club, canchas de tenis, alberca y acceso controlado.',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Carlos Mendoza',
      phone: '+52 55 9876 5432',
      email: 'carlos.mendoza@inmoelite.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
    },
    featured: false
  },
  {
    id: 6,
    title: 'Oficina Ejecutiva Corporativa',
    price: 45000,
    type: 'Oficina',
    status: 'Renta',
    location: 'Santa Fe, CDMX',
    beds: 0,
    baths: 2,
    area: 160,
    parking: 4,
    description: 'Oficina corporativa de primer nivel totalmente acondicionada en una de las torres corporativas más emblemáticas de Santa Fe. Ofrece recepción común, 4 privados, sala de juntas grande, cocineta equipada, sistemas contra incendios y aire acondicionado centralizado.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
    ],
    agent: {
      name: 'Laura Ríos',
      phone: '+52 55 5432 1098',
      email: 'laura.rios@inmoelite.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    featured: true
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('catalog');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [favorites, setFavorites] = useState([1, 2]); // Pre-selected favorite ids

  // Detailed Property Modal state
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Notification banner state
  const [notification, setNotification] = useState(null);

  // Search and Filter criteria states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('Todos');
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [filterBeds, setFilterBeds] = useState('Todos');
  const [priceRange, setPriceRange] = useState(10000000); // 10 Million max

  // Custom property publication form state
  const [newProperty, setNewProperty] = useState({
    title: '',
    price: '',
    type: 'Casa',
    status: 'Venta',
    location: '',
    beds: 3,
    baths: 2.5,
    area: 180,
    parking: 2,
    description: '',
    imagePreset: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
  });

  // Mortgage Calculator state
  const [calcPrice, setCalcPrice] = useState(5200000); // Preset with Depto Condesa price
  const [calcDownPayment, setCalcDownPayment] = useState(1040000); // 20% down
  const [calcInterestRate, setCalcInterestRate] = useState(9.5); // Average Mexican interest rate
  const [calcTerm, setCalcTerm] = useState(20); // 20 years term

  // Automatically update down payment when mortgage calculator price changes
  useEffect(() => {
    setCalcDownPayment(Math.round(calcPrice * 0.20));
  }, [calcPrice]);

  // Helper to show automated notification toasts
  const triggerNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  }, []);

  // Filter properties logic
  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'Todos' || p.type === filterType;
      const matchesStatus = filterStatus === 'Todos' || p.status === filterStatus;
      const matchesBeds = filterBeds === 'Todos' || p.beds >= parseInt(filterBeds, 10);
      const matchesPrice = p.price <= priceRange;

      return matchesSearch && matchesType && matchesStatus && matchesBeds && matchesPrice;
    });
  }, [properties, searchQuery, filterType, filterStatus, filterBeds, priceRange]);

  // Toggle favorite property
  const toggleFavorite = useCallback((id) => {
    setFavorites(prev => {
      if (prev.includes(id)) {
        triggerNotification('Inmueble retirado de tus favoritos', 'info');
        return prev.filter(fId => fId !== id);
      } else {
        triggerNotification('Inmueble añadido a tus favoritos', 'success');
        return [...prev, id];
      }
    });
  }, [triggerNotification]);

  // Handle publishing property
  const handlePublish = useCallback((e) => {
    e.preventDefault();
    if (!newProperty.title || !newProperty.price || !newProperty.location) {
      triggerNotification('Por favor, completa los campos requeridos', 'error');
      return;
    }

    const created = {
      id: Date.now(),
      title: newProperty.title,
      price: Number(newProperty.price),
      type: newProperty.type,
      status: newProperty.status,
      location: newProperty.location,
      beds: Number(newProperty.beds),
      baths: Number(newProperty.baths),
      area: Number(newProperty.area),
      parking: Number(newProperty.parking),
      description: newProperty.description || 'Sin descripción proporcionada.',
      images: [newProperty.imagePreset],
      agent: {
        name: 'Tú (Propietario)',
        phone: '+52 55 1234 5678',
        email: 'propietario@inmoelite.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
      },
      featured: false
    };

    setProperties(prev => [created, ...prev]);
    triggerNotification('¡Tu propiedad ha sido listada y publicada con éxito!', 'success');

    // Reset form
    setNewProperty({
      title: '',
      price: '',
      type: 'Casa',
      status: 'Venta',
      location: '',
      beds: 3,
      baths: 2.5,
      area: 180,
      parking: 2,
      description: '',
      imagePreset: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
    });

    // Go to catalog to see it live
    setActiveTab('catalog');
  }, [newProperty, triggerNotification]);

  // Interactive mortgage calculation values
  const mortgageMetrics = useMemo(() => {
    const principal = Math.max(0, calcPrice - calcDownPayment);
    const monthlyRate = (calcInterestRate / 12) / 100;
    const numberOfPayments = calcTerm * 12;

    let monthlyPayment = 0;
    if (monthlyRate > 0) {
      monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
                        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
      monthlyPayment = principal / numberOfPayments;
    }

    if (isNaN(monthlyPayment) || !isFinite(monthlyPayment)) {
      monthlyPayment = 0;
    }

    const totalPaid = monthlyPayment * numberOfPayments;
    const totalInterest = Math.max(0, totalPaid - principal);

    // Amortization dynamic chart points (simplification for charting trends over time)
    const chartData = [];
    let currentBalance = principal;
    for (let year = 1; year <= calcTerm; year++) {
      let annualInterestPaid = 0;
      let annualPrincipalPaid = 0;

      for (let month = 1; month <= 12; month++) {
        const interestForMonth = currentBalance * monthlyRate;
        const principalForMonth = monthlyPayment - interestForMonth;
        annualInterestPaid += interestForMonth;
        annualPrincipalPaid += principalForMonth;
        currentBalance = Math.max(0, currentBalance - principalForMonth);
      }

      chartData.push({
        year: `Año ${year}`,
        Saldo: Math.round(currentBalance),
        InteresAcumulado: Math.round(annualInterestPaid * year),
        CapitalPagado: Math.round(principal - currentBalance)
      });
    }

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalPaid: Math.round(totalPaid),
      totalInterest: Math.round(totalInterest),
      principal: Math.round(principal),
      chartData
    };
  }, [calcPrice, calcDownPayment, calcInterestRate, calcTerm]);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-white transition-all duration-300 transform translate-y-0 scale-100 ${
          notification.type === 'success' ? 'bg-emerald-600 border-emerald-500' :
          notification.type === 'info' ? 'bg-sky-600 border-sky-500' :
          'bg-rose-600 border-rose-500'
        }`}>
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">{notification.message}</span>
        </div>
      )}

      {/* --- Sidebar Menu Navigation --- */}
      <aside 
        className={`${sidebarOpen ? 'w-64 translate-x-0' : 'w-20 -translate-x-full md:translate-x-0'} fixed md:static inset-y-0 left-0 bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col shadow-2xl z-30`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center gap-2.5 font-bold text-white text-xl">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/30">
              <Home className="w-5 h-5 text-white" />
            </div>
            {(sidebarOpen || !sidebarOpen) && (
              <span className={`tracking-tight transition-opacity duration-300 ${!sidebarOpen && 'hidden md:inline'}`}>
                Inmo<span className="text-indigo-400">Elite</span>
              </span>
            )}
          </div>
          {sidebarOpen && (
            <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 py-8 px-4 space-y-2">
          <SidebarButton
            icon={Home}
            label="Ver Catálogo"
            isActive={activeTab === 'catalog'}
            isOpen={sidebarOpen}
            onClick={() => { setActiveTab('catalog'); setSidebarOpen(false); }}
          />
          <SidebarButton
            icon={Calculator}
            label="Simulador Crédito"
            isActive={activeTab === 'mortgage'}
            isOpen={sidebarOpen}
            onClick={() => { setActiveTab('mortgage'); setSidebarOpen(false); }}
          />
          <SidebarButton
            icon={PlusCircle}
            label="Publicar Propiedad"
            isActive={activeTab === 'publish'}
            isOpen={sidebarOpen}
            onClick={() => { setActiveTab('publish'); setSidebarOpen(false); }}
          />
          <SidebarButton
            icon={Heart}
            label={`Mis Favoritos (${favorites.length})`}
            isActive={activeTab === 'favorites'}
            isOpen={sidebarOpen}
            onClick={() => { setActiveTab('favorites'); setSidebarOpen(false); }}
          />
        </nav>

        <div className="p-4 border-t border-slate-800 flex items-center justify-center">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all duration-200"
            aria-label="Toggle Sidebar"
          >
            <Sliders size={20} />
          </button>
        </div>
      </aside>

      {/* --- Main Application Frame --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">

        {/* Header Bar */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center bg-slate-100 rounded-2xl px-4 py-2.5 w-80 lg:w-96 border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all duration-200">
              <Search className="w-4 h-4 text-slate-400 mr-2.5" />
              <input
                type="text"
                placeholder="Busca ciudad, colonia o código postal..."
                className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-800">Inversionista Elite</p>
                <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium">Socio VIP</span>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/20">
                IE
              </div>
            </div>
          </div>
        </header>

        {/* --- Scrollable Content Screen --- */}
        <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* --- TAB CONTENT: CATALOG --- */}
            {activeTab === 'catalog' && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 md:p-12 shadow-xl">
                  <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80')" }}></div>
                  <div className="relative z-10 max-w-2xl text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/30 text-indigo-300 border border-indigo-400/20 mb-4">
                      <Sparkles className="w-3.5 h-3.5" /> Tu próximo hogar te espera
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Encuentra Propiedades de Ensueño</h1>
                    <p className="text-slate-300 text-base md:text-lg mb-6 leading-relaxed">
                      Explora la más exclusiva selección de casas de campo, lofts contemporáneos, y departamentos lujosos listos para habitar.
                    </p>
                  </div>
                </div>

                {/* Search & Filters Component */}
                <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      <Filter className="w-5 h-5 text-indigo-600" /> Filtros de Búsqueda
                    </h2>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setFilterType('Todos');
                        setFilterStatus('Todos');
                        setFilterBeds('Todos');
                        setPriceRange(10000000);
                        triggerNotification('Filtros reiniciados correctamente', 'info');
                      }}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold"
                    >
                      Restablecer todo
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* Search Field for Mobile */}
                    <div className="sm:hidden flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Palabra clave</label>
                      <input
                        type="text"
                        placeholder="Buscar..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:border-indigo-500"
                      />
                    </div>

                    {/* Property Type Filter */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo de Inmueble</label>
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500/20"
                      >
                        <option value="Todos">Todos los tipos</option>
                        <option value="Casa">Casas</option>
                        <option value="Departamento">Departamentos</option>
                        <option value="Terreno">Terrenos</option>
                        <option value="Oficina">Oficinas</option>
                      </select>
                    </div>

                    {/* Status Filter */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Operación</label>
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500/20"
                      >
                        <option value="Todos">Comprar o Rentar</option>
                        <option value="Venta">En Venta</option>
                        <option value="Renta">En Renta</option>
                      </select>
                    </div>

                    {/* Rooms/Beds Filter */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Habitaciones mín.</label>
                      <select
                        value={filterBeds}
                        onChange={(e) => setFilterBeds(e.target.value)}
                        className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500/20"
                      >
                        <option value="Todos">Cualquiera</option>
                        <option value="1">1+ recámara</option>
                        <option value="2">2+ recámaras</option>
                        <option value="3">3+ recámaras</option>
                        <option value="4">4+ recámaras</option>
                      </select>
                    </div>

                    {/* Price Slider Filter */}
                    <div className="flex flex-col gap-1.5 lg:col-span-2">
                      <div className="flex justify-between">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Presupuesto Máximo</label>
                        <span className="text-xs font-bold text-indigo-600">${priceRange.toLocaleString()} MXN</span>
                      </div>
                      <input
                        type="range"
                        min={15000}
                        max={10000000}
                        step={50000}
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full accent-indigo-600 h-2 bg-slate-100 rounded-lg cursor-pointer mt-2"
                      />
                    </div>
                  </div>
                </div>

                {/* Properties Catalog List */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">Inmuebles Disponibles</h3>
                      <p className="text-slate-500 text-sm">Mostrando {filteredProperties.length} propiedades filtradas</p>
                    </div>
                  </div>

                  {filteredProperties.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                      <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <h4 className="text-lg font-bold text-slate-700">No encontramos resultados</h4>
                      <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">Prueba reiniciando los filtros de búsqueda o ampliando tu rango de presupuesto.</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setFilterType('Todos');
                          setFilterStatus('Todos');
                          setFilterBeds('Todos');
                          setPriceRange(10000000);
                        }}
                        className="bg-indigo-600 text-white font-medium px-5 py-2.5 rounded-xl text-sm mt-6 hover:bg-indigo-700 transition"
                      >
                        Ver todas las propiedades
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredProperties.map((p) => (
                        <PropertyCard
                          key={p.id}
                          property={p}
                          isFavorite={favorites.includes(p.id)}
                          onToggleFavorite={() => toggleFavorite(p.id)}
                          onClick={() => setSelectedProperty(p)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* --- TAB CONTENT: MORTGAGE CALCULATOR --- */}
            {activeTab === 'mortgage' && (
              <div className="space-y-8 animation-fade-in">
                {/* Intro Card */}
                <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
                  <div className="relative z-10 max-w-xl">
                    <span className="bg-indigo-800 text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">Planifica tu Compra</span>
                    <h2 className="text-3xl font-bold mb-2">Simulador de Crédito Hipotecario</h2>
                    <p className="text-indigo-200 text-sm">
                      Conoce con total transparencia tu mensualidad estimada y analiza el costo de financiamiento antes de tomar la decisión más importante.
                    </p>
                  </div>
                  <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-800 rounded-full mix-blend-multiply filter blur-3xl opacity-40 translate-x-20 -translate-y-10"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Inputs Box */}
                  <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 space-y-6">
                    <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-3 flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-indigo-600" /> Parámetros de Simulación
                    </h3>

                    {/* Selector de Inmuebles para Cargar Precio */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cargar Precio de Propiedad</label>
                      <select
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val > 0) {
                            setCalcPrice(val);
                          }
                        }}
                        className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                      >
                        <option value="">-- Elige una propiedad para prellenar --</option>
                        {properties.map(p => (
                          <option key={p.id} value={p.price}>{p.title} (${p.price.toLocaleString()} MXN)</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Valor Comercial de la Propiedad</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                        <input
                          type="number"
                          value={calcPrice}
                          onChange={(e) => setCalcPrice(Math.max(0, Number(e.target.value)))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl pl-8 pr-4 py-3 outline-none focus:border-indigo-500 w-full font-semibold"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Enganche o Pago Inicial</label>
                        <span className="text-xs text-indigo-600 font-bold">({((calcDownPayment / calcPrice) * 100).toFixed(0)}%)</span>
                      </div>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                        <input
                          type="number"
                          value={calcDownPayment}
                          onChange={(e) => setCalcDownPayment(Math.max(0, Number(e.target.value)))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl pl-8 pr-4 py-3 outline-none focus:border-indigo-500 w-full"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tasa de Interés Anual (%)</label>
                        <span className="text-xs text-indigo-600 font-bold">{calcInterestRate}%</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={18}
                        step={0.1}
                        value={calcInterestRate}
                        onChange={(e) => setCalcInterestRate(Number(e.target.value))}
                        className="w-full accent-indigo-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Plazo del Crédito</label>
                      <div className="grid grid-cols-4 gap-2">
                        {[10, 15, 20, 30].map(y => (
                          <button
                            key={y}
                            onClick={() => setCalcTerm(y)}
                            className={`py-2 rounded-xl text-sm font-semibold transition ${
                              calcTerm === y ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                            }`}
                          >
                            {y} Años
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Calculated Outputs Frame & Chart */}
                  <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 lg:col-span-2 space-y-6">
                    <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-3">Resumen de Pagos Estimados</h3>

                    {/* Primary Monthly KPI Block */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-indigo-50 rounded-2xl text-center">
                        <p className="text-xs text-indigo-700 font-bold uppercase tracking-wider mb-1">Pago Mensual Sugerido</p>
                        <h4 className="text-2xl font-black text-indigo-900">${mortgageMetrics.monthlyPayment.toLocaleString()} MXN</h4>
                        <span className="text-slate-400 text-xs mt-1 block">Capital + Interés</span>
                      </div>
                      <div className="p-4 bg-emerald-50 rounded-2xl text-center">
                        <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">Total Crédito Solicitado</p>
                        <h4 className="text-2xl font-black text-emerald-900">${mortgageMetrics.principal.toLocaleString()} MXN</h4>
                        <span className="text-slate-400 text-xs mt-1 block">Precio - Enganche</span>
                      </div>
                      <div className="p-4 bg-amber-50 rounded-2xl text-center">
                        <p className="text-xs text-amber-700 font-bold uppercase tracking-wider mb-1">Interés Total a Pagar</p>
                        <h4 className="text-2xl font-black text-amber-900">${mortgageMetrics.totalInterest.toLocaleString()} MXN</h4>
                        <span className="text-slate-400 text-xs mt-1 block">En {calcTerm} años</span>
                      </div>
                    </div>

                    {/* Recharts Area Chart */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-700">Progreso del Crédito por Año</h4>
                      <p className="text-xs text-slate-400">Representación de la amortización, capital e intereses acumulados</p>

                      <div className="h-64 w-full pt-4">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={mortgageMetrics.chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorCapital" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(value) => `$${value/1000}k`} />
                            <Tooltip formatter={(value) => `$${value.toLocaleString()} MXN`} />
                            <Area
                              type="monotone"
                              dataKey="CapitalPagado"
                              stroke="#4f46e5"
                              strokeWidth={2}
                              fillOpacity={1}
                              fill="url(#colorCapital)"
                              name="Capital Amortizado"
                            />
                            <Area
                              type="monotone"
                              dataKey="Saldo"
                              stroke="#f59e0b"
                              strokeWidth={2}
                              fillOpacity={1}
                              fill="url(#colorSaldo)"
                              name="Saldo Insoluto"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="flex gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <Info className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Esta simulación es para fines informativos y de carácter demostrativo. Las tasas reales de mercado, seguros de vida/daño, y comisiones notariales pueden variar según la institución financiera elegida.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB CONTENT: PUBLISH PROPERTY --- */}
            {activeTab === 'publish' && (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100">
                  <div className="text-center mb-8 border-b border-slate-100 pb-6">
                    <h2 className="text-2xl font-black text-slate-800">Publica tu Propiedad Directamente</h2>
                    <p className="text-slate-500 text-sm mt-1">Llena el siguiente formulario para que tu anuncio se publique de forma inmediata en el catálogo.</p>
                  </div>

                  <form onSubmit={handlePublish} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                      {/* Title */}
                      <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Título del Anuncio *</label>
                        <input
                          type="text"
                          placeholder="Ej: Hermoso Departamento con Vista Arbolada en la Del Valle"
                          required
                          value={newProperty.title}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, title: e.target.value }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      {/* Price */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Precio Solicitado (MXN) *</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                          <input
                            type="number"
                            placeholder="Ej: 3500000 o 25000"
                            required
                            value={newProperty.price}
                            onChange={(e) => setNewProperty(prev => ({ ...prev, price: e.target.value }))}
                            className="bg-slate-50 border border-slate-200 text-sm rounded-xl pl-8 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 w-full"
                          />
                        </div>
                      </div>

                      {/* Location */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Ubicación Completa *</label>
                        <input
                          type="text"
                          placeholder="Ej: Roma Norte, CDMX o Juriquilla, Qro."
                          required
                          value={newProperty.location}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, location: e.target.value }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      {/* Type */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Tipo de Propiedad</label>
                        <select
                          value={newProperty.type}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, type: e.target.value }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                        >
                          <option value="Casa">Casa</option>
                          <option value="Departamento">Departamento</option>
                          <option value="Terreno">Terreno</option>
                          <option value="Oficina">Oficina</option>
                        </select>
                      </div>

                      {/* Status */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Tipo de Operación</label>
                        <select
                          value={newProperty.status}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, status: e.target.value }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                        >
                          <option value="Venta">Venta</option>
                          <option value="Renta">Renta</option>
                        </select>
                      </div>

                      {/* Beds */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Habitaciones</label>
                        <input
                          type="number"
                          value={newProperty.beds}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, beds: Number(e.target.value) }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                        />
                      </div>

                      {/* Baths */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Baños</label>
                        <input
                          type="number"
                          value={newProperty.baths}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, baths: Number(e.target.value) }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                        />
                      </div>

                      {/* Parking */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Cajones Estacionamiento</label>
                        <input
                          type="number"
                          value={newProperty.parking}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, parking: Number(e.target.value) }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                        />
                      </div>

                      {/* Area */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Área Terreno/Construcción (m²)</label>
                        <input
                          type="number"
                          value={newProperty.area}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, area: Number(e.target.value) }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none"
                        />
                      </div>

                      {/* Photo Preset Selection */}
                      <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Elegir Imagen Representativa</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: 'Casa Moderna', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80' },
                            { label: 'Depto Loft', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80' },
                            { label: 'Terreno / Campo', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80' }
                          ].map(opt => (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => setNewProperty(prev => ({ ...prev, imagePreset: opt.url }))}
                              className={`p-1.5 rounded-xl border-2 overflow-hidden flex flex-col items-center gap-1 transition ${
                                newProperty.imagePreset === opt.url ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-slate-300'
                              }`}
                            >
                              <img src={opt.url} alt={opt.label} className="w-full h-16 object-cover rounded-lg" />
                              <span className="text-[10px] font-bold text-slate-600">{opt.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Descripción del Inmueble</label>
                        <textarea
                          rows={4}
                          placeholder="Escribe los aspectos destacados, comodidades adicionales, estado de conservación..."
                          value={newProperty.description}
                          onChange={(e) => setNewProperty(prev => ({ ...prev, description: e.target.value }))}
                          className="bg-slate-50 border border-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                    </div>

                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-indigo-600/20 transition flex items-center justify-center gap-2"
                    >
                      <PlusCircle className="w-5 h-5" /> Publicar Anuncio Ahora
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* --- TAB CONTENT: FAVORITES --- */}
            {activeTab === 'favorites' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-800">Tus Inmuebles Favoritos</h2>
                  <p className="text-slate-500 text-sm">Organiza y compara tus mejores opciones guardadas</p>
                </div>

                {favorites.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto">
                    <Heart className="w-12 h-12 text-rose-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-700">No tienes favoritos guardados</h3>
                    <p className="text-slate-500 text-sm mt-1">Explora el catálogo general y haz clic en el corazón de cualquier propiedad para guardarla aquí.</p>
                    <button
                      onClick={() => setActiveTab('catalog')}
                      className="bg-indigo-600 text-white font-medium px-5 py-2.5 rounded-xl text-sm mt-6 hover:bg-indigo-700 transition"
                    >
                      Volver al Catálogo
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.filter(p => favorites.includes(p.id)).map(p => (
                      <PropertyCard
                        key={p.id}
                        property={p}
                        isFavorite={true}
                        onToggleFavorite={() => toggleFavorite(p.id)}
                        onClick={() => setSelectedProperty(p)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </main>

      {/* --- PROPERTY DETAIL MODAL (MODERNO E INTERACTIVO) --- */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          isFavorite={favorites.includes(selectedProperty.id)}
          onToggleFavorite={() => toggleFavorite(selectedProperty.id)}
          onSimulateMortgage={() => {
            setCalcPrice(selectedProperty.price);
            setActiveTab('mortgage');
            setSelectedProperty(null);
            triggerNotification('Precio de propiedad cargado al simulador hipotecario', 'info');
          }}
          triggerNotification={triggerNotification}
        />
      )}

    </div>
  );
}

// --- SUB-COMPONENT: SIDEBAR NAV BUTTON ---
const SidebarButton = React.memo(({ icon: Icon, label, isActive, onClick, isOpen }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center w-full p-3.5 rounded-2xl transition-all duration-200 group
      ${isActive 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 font-semibold'
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }
      ${!isOpen && 'justify-center md:justify-start'}
    `}
  >
    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'} flex-shrink-0`} />
    <span className={`ml-3.5 text-sm transition-opacity duration-300 ${!isOpen && 'hidden md:inline'}`}>{label}</span>
  </button>
));

SidebarButton.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  isOpen: PropTypes.bool.isRequired,
};

// --- SUB-COMPONENT: REAL ESTATE PROPERTY CARD ---
const PropertyCard = React.memo(({ property, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
      {/* Image and badges */}
      <div className="relative h-56 overflow-hidden bg-slate-100 flex-shrink-0">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          loading="lazy"
        />
        {/* Status Tag */}
        <div className="absolute top-4 left-4 flex gap-1.5">
          <span className={`px-3 py-1 text-xs font-black rounded-full uppercase tracking-wider text-white ${
            property.status === 'Venta' ? 'bg-indigo-600' : 'bg-emerald-600'
          }`}>
            En {property.status}
          </span>
          {property.featured && (
            <span className="bg-amber-500 text-white px-3 py-1 text-xs font-black rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Destacada
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-full shadow-md backdrop-blur-md transition ${
            isFavorite ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-600 hover:bg-white'
          }`}
          aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Details Box */}
      <div className="p-5 flex-1 flex flex-col justify-between" onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => { if(e.key === 'Enter') onClick(); }}>
        <div className="space-y-2.5">
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-bold text-indigo-600 uppercase">{property.type}</span>
            <span className="text-lg font-black text-slate-800">
              ${property.price.toLocaleString()} MXN
              {property.status === 'Renta' && <span className="text-xs font-normal text-slate-500"> /mes</span>}
            </span>
          </div>

          <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition line-clamp-1">{property.title}</h4>

          <p className="text-slate-400 text-xs flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" /> {property.location}
          </p>
        </div>

        {/* Interior Specs */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
          {property.beds > 0 && (
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <Bed className="w-3.5 h-3.5" /> {property.beds} Rec.
            </span>
          )}
          {property.baths > 0 && (
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <Bath className="w-3.5 h-3.5" /> {property.baths} Baños
            </span>
          )}
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Maximize2 className="w-3.5 h-3.5" /> {property.area} m²
          </span>
        </div>
      </div>
    </div>
  );
});

PropertyCard.propTypes = {
  property: PropTypes.object.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  onClick: PropTypes.func.isRequired,
};

// --- SUB-COMPONENT: PROPERTY DETAIL MODAL ---
function PropertyDetailModal({ property, onClose, isFavorite, onToggleFavorite, onSimulateMortgage, triggerNotification }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', msg: 'Me interesa esta propiedad. Deseo más informes.' });
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    triggerNotification(`¡Mensaje enviado a ${property.agent.name}! Se contactará contigo a la brevedad.`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-slate-900/40 hover:bg-slate-900/60 text-white p-2.5 rounded-full backdrop-blur-md transition"
          aria-label="Cerrar detalles"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1">
          {/* Main Visual Carousel/Header */}
          <div className="relative h-[300px] md:h-[450px] bg-slate-100 flex-shrink-0">
            <img
              src={property.images[activeImgIdx]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

            {/* Carousel Controls */}
            {property.images.length > 1 && (
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button
                  onClick={() => setActiveImgIdx(prev => prev === 0 ? property.images.length - 1 : prev - 1)}
                  className="pointer-events-auto bg-white/80 hover:bg-white text-slate-800 p-2 rounded-full shadow"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImgIdx(prev => prev === property.images.length - 1 ? 0 : prev + 1)}
                  className="pointer-events-auto bg-white/80 hover:bg-white text-slate-800 p-2 rounded-full shadow"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Bottom Title Info */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <span className="text-xs bg-indigo-600 px-3 py-1 font-bold rounded-full uppercase tracking-wider">{property.type}</span>
              <h3 className="text-2xl md:text-3xl font-black">{property.title}</h3>
              <p className="text-slate-200 text-sm flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-300" /> {property.location}
              </p>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {property.images.length > 1 && (
            <div className="flex gap-2 p-4 bg-slate-50 border-b border-slate-100 overflow-x-auto">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-20 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0 transition ${
                    activeImgIdx === idx ? 'border-indigo-600 scale-95' : 'border-transparent hover:border-slate-300'
                  }`}
                >
                  <img src={img} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Detailed Content Columns */}
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column: Specs, Desc, Simulated Map */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="text-center md:text-left">
                  <span className="text-xs text-slate-400 font-bold block uppercase">PRECIO</span>
                  <span className="text-2xl font-black text-indigo-600">${property.price.toLocaleString()} MXN</span>
                </div>

                <div className="flex gap-6">
                  {property.beds > 0 && (
                    <div className="text-center">
                      <span className="text-xs text-slate-400 font-bold block uppercase">Recámaras</span>
                      <span className="text-base font-bold text-slate-700">{property.beds}</span>
                    </div>
                  )}
                  {property.baths > 0 && (
                    <div className="text-center">
                      <span className="text-xs text-slate-400 font-bold block uppercase">Baños</span>
                      <span className="text-base font-bold text-slate-700">{property.baths}</span>
                    </div>
                  )}
                  <div className="text-center">
                    <span className="text-xs text-slate-400 font-bold block uppercase">Metros</span>
                    <span className="text-base font-bold text-slate-700">{property.area} m²</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2">Descripción General</h4>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{property.description}</p>
              </div>

              {/* Simulated Interactive Map */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2">Ubicación Estratégica</h4>
                <p className="text-xs text-slate-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {property.location}</p>
                <div className="h-44 bg-slate-100 rounded-2xl border border-slate-200 relative overflow-hidden flex items-center justify-center">
                  {/* Fake Grid Map Background */}
                  <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
                  <div className="absolute w-24 h-24 bg-indigo-500/20 rounded-full animate-ping"></div>
                  <div className="relative z-10 flex flex-col items-center gap-1.5 bg-white py-2 px-4 rounded-full shadow-lg border">
                    <MapPin className="w-6 h-6 text-indigo-600" />
                    <span className="text-[10px] font-black uppercase text-indigo-600">Ver en Google Maps</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Agent Box */}
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <h4 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-2">Agente Asignado</h4>

                {/* Agent Card */}
                <div className="flex items-center gap-4">
                  <img src={property.agent.avatar} alt={property.agent.name} className="w-14 h-14 rounded-full object-cover border" />
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm">{property.agent.name}</h5>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-bold">Asesor Senior</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <a href={`tel:${property.agent.phone}`} className="flex items-center gap-3 text-xs font-semibold text-slate-600 bg-white p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                    <Phone className="w-4 h-4 text-indigo-600" /> {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center gap-3 text-xs font-semibold text-slate-600 bg-white p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                    <Mail className="w-4 h-4 text-indigo-600" /> {property.agent.email}
                  </a>
                </div>

                {/* Form */}
                {submitted ? (
                  <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl border border-emerald-200 text-center space-y-2">
                    <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                    <h5 className="font-bold text-sm">¡Mensaje Recibido!</h5>
                    <p className="text-xs">Te contactaremos por correo o WhatsApp a la brevedad.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Tu nombre completo"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      className="bg-white border border-slate-200 text-xs rounded-xl p-3 outline-none w-full"
                    />
                    <input
                      type="email"
                      placeholder="Correo electrónico"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                      className="bg-white border border-slate-200 text-xs rounded-xl p-3 outline-none w-full"
                    />
                    <textarea
                      rows={3}
                      value={contactForm.msg}
                      onChange={(e) => setContactForm(prev => ({ ...prev, msg: e.target.value }))}
                      className="bg-white border border-slate-200 text-xs rounded-xl p-3 outline-none w-full"
                    />
                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow"
                    >
                      <Send className="w-3.5 h-3.5" /> Enviar Mensaje
                    </button>
                  </form>
                )}
              </div>

              {/* Quick Mortgage Route Button */}
              {property.status === 'Venta' && (
                <div className="border-t border-slate-100 pt-4 mt-4 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider mb-2">¿Necesitas Financiamiento?</p>
                  <button
                    onClick={onSimulateMortgage}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
                  >
                    <Calculator className="w-3.5 h-3.5 text-indigo-400" /> Simular Hipoteca
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

PropertyDetailModal.propTypes = {
  property: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  onSimulateMortgage: PropTypes.func.isRequired,
  triggerNotification: PropTypes.func.isRequired,
};
