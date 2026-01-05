
import React, { useState, useMemo } from 'react';
import { Category, Product, CartItem, ViewState } from './types';
import { ProductCard } from './components/ProductCard';
import { AIChatWidget } from './components/AIChatWidget';
import { 
  ShoppingCart, Search, Menu, Monitor, Cpu, HardDrive, Trash2, Plus, Minus, 
  ArrowLeft, CheckCircle, CreditCard, ShieldCheck, Truck, Sparkles, Bot, 
  MapPin, Phone, Mail, HelpCircle, FileText, User, Star, Settings, ExternalLink,
  ChevronRight, Facebook, Instagram, Twitter, Box, Zap, Clock, Info, AlertCircle,
  History, Target, Rocket, Award, Users, Heart, Shield, Lightbulb, RefreshCw
} from 'lucide-react';
import { Button } from './components/Button';

// --- INVENTORY DATA ---
const INVENTORY: Product[] = [
  // CPUs
  { id: 'cpu-1', name: 'Intel Core i9-14900K', price: 15990000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: 'Socket LGA1700, 24 Cores (8P+16E), 6.0GHz Boost', description: 'Vi xử lý flagship mạnh mẽ nhất thế giới dành cho người dùng cuối. Với 24 nhân và tốc độ lên tới 6.0GHz, đây là lựa chọn tối thượng cho gaming 4K và làm việc chuyên nghiệp như render 3D, dựng phim.' },
  { id: 'cpu-2', name: 'AMD Ryzen 7 7800X3D', price: 10500000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: 'Socket AM5, 8 Cores, 16 Threads, 3D V-Cache', description: 'Vị vua không ngai của làng game. Công nghệ 3D V-Cache đột phá giúp tăng bộ nhớ đệm L3 lên cực lớn, mang lại hiệu năng chơi game vượt trội so với mọi đối thủ trong cùng phân khúc.' },
  { id: 'cpu-3', name: 'Intel Core i5-13600K', price: 8200000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: 'Socket LGA1700, 14 Cores (6P+8E), 5.1GHz', description: 'Sự lựa chọn "quốc dân" cho các dàn máy high-end tầm trung. Cân bằng hoàn hảo giữa hiệu năng chơi game và khả năng đa nhiệm mạnh mẽ.' },
  
  // Motherboards
  { id: 'mb-1', name: 'ASUS ROG MAXIMUS Z790 HERO', price: 12500000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: 'Socket LGA1700, DDR5, Z790 Chipset, Wi-Fi 6E', description: 'Dòng bo mạch chủ cao cấp nhất của ASUS với khả năng ép xung đỉnh cao, dàn VRM siêu khủng và thiết kế LED RGB sang trọng.' },
  { id: 'mb-2', name: 'MSI MAG B760M Mortar WiFi', price: 4200000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: 'Socket LGA1700, DDR5, B760 Chipset, mATX', description: 'Bền bỉ như một chiếc xe tăng. Đây là lựa chọn hàng đầu cho các cấu hình Intel tầm trung với sự ổn định tuyệt đối và đầy đủ các kết nối hiện đại.' },
  
  // RAM
  { id: 'ram-1', name: 'Corsair Dominator Titanium 32GB', price: 6500000, category: Category.RAM, image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800', specs: 'DDR5, 7200MHz, 2x16GB, CL34', description: 'Đỉnh cao của bộ nhớ RAM. Hiệu suất cực nhanh cùng thanh LED có thể thay thế và khả năng tùy biến vô hạn qua phần mềm iCUE.' },
  
  // GPUs
  { id: 'gpu-1', name: 'ASUS ROG Strix RTX 4090 OC', price: 58900000, category: Category.GPU, image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800', specs: '24GB GDDR6X, DLSS 3.5, RGB Lighting', description: 'Quái vật đồ họa mạnh nhất hành tinh. Chinh phục mọi tựa game ở độ phân giải 4K Ultra Settings với sự hỗ trợ của công nghệ AI DLSS 3.5.' },
  
  // Storage
  { id: 'st-1', name: 'Samsung 990 Pro 2TB', price: 4500000, category: Category.STORAGE, image: 'https://images.unsplash.com/photo-1597872200370-499df5d44d7d?auto=format&fit=crop&q=80&w=800', specs: 'NVMe Gen4, Read: 7450MB/s, Write: 6900MB/s', description: 'Ổ cứng SSD nhanh nhất chuẩn Gen 4 hiện nay. Độ bền cực cao và phần mềm Samsung Magician tối ưu tuyệt vời.' },

  // PSUs
  { id: 'psu-1', name: 'Seasonic Vertex GX-1000', price: 5200000, category: Category.PSU, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: '1000W, 80+ Gold, Full Modular, ATX 3.0', description: 'Nguồn chuẩn ATX 3.0 cao cấp nhất với dây 12VHPWR đi kèm sẵn, sẵn sàng cung cấp năng lượng sạch và ổn định cho RTX 4090.' },

  // Cases
  { id: 'case-1', name: 'Lian Li O11 Dynamic EVO', price: 4500000, category: Category.CASE, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: 'Mid Tower, Dual Chamber, Tempered Glass', description: 'Vỏ case "quốc dân" của những bộ máy high-end. Thiết kế kính cường lực 2 mặt giúp khoe trọn vẻ đẹp của nội thất bên trong.' },

  // Monitors
  { id: 'mon-1', name: 'LG UltraGear 27GR95QE-B', price: 21500000, category: Category.MONITOR, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', specs: '27" OLED, 2K, 240Hz, 0.03ms GtG', description: 'Màn hình OLED chuyên game hàng đầu thế giới. Độ phản hồi gần như bằng không mang lại lợi thế tuyệt đối trong các tựa game bắn súng.' },
];

const BUILDER_STEPS = [
  { category: Category.CPU, name: 'Vi xử lý (CPU)', icon: Cpu },
  { category: Category.MAINBOARD, name: 'Bo mạch chủ (Mainboard)', icon: Box },
  { category: Category.RAM, name: 'Bộ nhớ (RAM)', icon: Zap },
  { category: Category.GPU, name: 'Card đồ họa (GPU)', icon: Monitor },
  { category: Category.STORAGE, name: 'Ổ cứng (SSD/HDD)', icon: HardDrive },
  { category: Category.PSU, name: 'Bộ nguồn (PSU)', icon: Zap },
  { category: Category.CASE, name: 'Vỏ máy (Case)', icon: Box }
];

// --- COMPONENTS ---
const Header: React.FC<{ view: ViewState; setView: (v: ViewState) => void; cartCount: number }> = ({ view, setView, cartCount }) => (
  <nav className="sticky top-0 z-40 w-full glass border-b border-slate-100 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('HOME')}>
          <div className="bg-slate-900 p-2 rounded-xl text-white group-hover:bg-brand-accent transition-all"><Monitor className="w-5 h-5" /></div>
          <span className="text-xl font-extrabold text-slate-900 tracking-tight">NexusPC</span>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          <button onClick={() => setView('SHOP')} className={`text-sm font-bold transition-colors ${view === 'SHOP' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Sản phẩm</button>
          <button onClick={() => setView('BUILDER')} className={`text-sm font-bold transition-colors ${view === 'BUILDER' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Tự build PC</button>
          <button onClick={() => setView('ABOUT')} className={`text-sm font-bold transition-colors ${view === 'ABOUT' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Giới thiệu</button>
          <button onClick={() => setView('LOCATIONS')} className={`text-sm font-bold transition-colors ${view === 'LOCATIONS' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Cửa hàng</button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setView('ACCOUNT')} className="p-2.5 hover:bg-slate-50 rounded-xl transition-colors"><User className="w-5 h-5 text-slate-600" /></button>
        <div className="relative cursor-pointer p-2.5 hover:bg-slate-50 rounded-xl transition-colors" onClick={() => setView('CART')}>
          <ShoppingCart className="w-5 h-5 text-slate-600" />
          {cartCount > 0 && <span className="absolute top-1 right-1 bg-brand-accent text-white text-[10px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-white">{cartCount}</span>}
        </div>
      </div>
    </div>
  </nav>
);

const AboutView = () => (
  <div className="animate-fade-in py-16">
    <div className="max-w-6xl mx-auto px-4">
      {/* Title */}
      <div className="text-center mb-24">
        <span className="inline-block py-1 px-3 bg-blue-50 text-brand-accent rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4">Câu chuyện thương hiệu</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.2]">Hành trình NexusPC</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Chúng tôi không chỉ lắp ráp máy tính, chúng tôi kiến tạo công cụ cho những nhà kiến tạo tương lai.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
        <div className="order-2 lg:order-1">
          <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Sứ mệnh & Tầm nhìn</h2>
          <div className="space-y-10">
            <div className="flex gap-6">
                <div className="w-16 h-16 shrink-0 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl">
                    <Target className="w-8 h-8" />
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-2">Sứ mệnh: Vượt qua giới hạn</h3>
                    <p className="text-slate-500 leading-relaxed">Mang công nghệ điện toán cấp cao đến tay mọi người dùng với chi phí tối ưu nhất, giúp hiện thực hóa những ý tưởng điên rồ nhất của bạn.</p>
                </div>
            </div>
            <div className="flex gap-6">
                <div className="w-16 h-16 shrink-0 bg-brand-accent rounded-[1.5rem] flex items-center justify-center text-white shadow-xl">
                    <Lightbulb className="w-8 h-8" />
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-2">Tầm nhìn 2030</h3>
                    <p className="text-slate-500 leading-relaxed">Trở thành hệ sinh thái PC thông minh số 1 Đông Nam Á, nơi AI và phần cứng giao thoa để tạo ra trải nghiệm người dùng hoàn hảo.</p>
                </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative">
          <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[3rem] shadow-2xl border border-slate-100 hidden md:block">
            <div className="flex items-center gap-4 mb-2">
                <Users className="w-6 h-6 text-brand-accent" />
                <span className="text-3xl font-black text-slate-900">50,000+</span>
            </div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Khách hàng tin tưởng</p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-32">
        <h2 className="text-4xl font-black text-center text-slate-900 mb-16 tracking-tight">Giá trị cốt lõi</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { icon: Shield, title: "Trung thực tuyệt đối", desc: "Mọi linh kiện đều có nguồn gốc rõ ràng, nói không với hàng giả, hàng kém chất lượng." },
                { icon: Zap, title: "Tốc độ tiên phong", desc: "Luôn là đơn vị cập nhật phần cứng mới nhất thị trường sớm nhất Việt Nam." },
                { icon: Heart, title: "Hậu mãi tận tâm", desc: "Chính sách bảo hành 1-đổi-1 trong 30 ngày và hỗ trợ kỹ thuật trọn đời máy." }
            ].map((v, i) => (
                <div key={i} className="p-10 bg-white border border-slate-100 rounded-[3rem] shadow-sm hover:shadow-xl transition-all text-center group">
                    <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-accent group-hover:text-white transition-all">
                        <v.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
            ))}
        </div>
      </div>

      {/* History */}
      <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-accent opacity-10 blur-[100px]"></div>
        <div className="relative z-10">
            <h2 className="text-4xl font-black mb-16 tracking-tight">Lịch sử phát triển</h2>
            <div className="space-y-12">
                {[
                    { year: "2018", title: "Cánh cửa đầu tiên", desc: "Cửa hàng rộng 20m2 ra đời với 3 thành viên chung niềm đam mê PC Modding." },
                    { year: "2021", title: "Số hóa trải nghiệm", desc: "Xây dựng nền tảng thương mại điện tử chuyên sâu về PC đầu tiên tại VN." },
                    { year: "2024", title: "Kỷ nguyên Nexus AI", desc: "Ra mắt hệ thống tư vấn Gemini AI, tái định nghĩa cách build PC của người dùng." }
                ].map((h, i) => (
                    <div key={i} className="flex flex-col md:flex-row gap-8 md:items-center">
                        <div className="text-5xl font-black text-brand-accent opacity-50 shrink-0 md:w-32">{h.year}</div>
                        <div className="h-0.5 flex-1 bg-white/10 hidden md:block"></div>
                        <div className="md:w-1/2">
                            <h4 className="text-xl font-bold mb-2">{h.title}</h4>
                            <p className="text-slate-400 text-sm">{h.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  </div>
);

const PCBuilderView = ({ onComplete }: { onComplete: (parts: Product[]) => void }) => {
  const [selectedParts, setSelectedParts] = useState<Record<string, Product>>({});
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const totalPrice = useMemo(() => {
    return (Object.values(selectedParts) as Product[]).reduce((sum, p) => sum + p.price, 0);
  }, [selectedParts]);

  const handleSelect = (product: Product) => {
    setSelectedParts(prev => ({ ...prev, [product.category]: product }));
    setActiveCategory(null);
  };

  const isCompatible = (product: Product): { compatible: boolean; reason?: string } => {
    if (product.category === Category.MAINBOARD && selectedParts[Category.CPU]) {
      const cpuSocket = selectedParts[Category.CPU].specs.match(/Socket [^,]+/)?.[0];
      const mbSocket = product.specs.match(/Socket [^,]+/)?.[0];
      if (cpuSocket && mbSocket && cpuSocket !== mbSocket) {
        return { compatible: false, reason: `Cần bo mạch chủ socket ${cpuSocket}` };
      }
    }
    if (product.category === Category.CPU && selectedParts[Category.MAINBOARD]) {
      const mbSocket = selectedParts[Category.MAINBOARD].specs.match(/Socket [^,]+/)?.[0];
      const cpuSocket = product.specs.match(/Socket [^,]+/)?.[0];
      if (cpuSocket && mbSocket && cpuSocket !== mbSocket) {
        return { compatible: false, reason: `Cần vi xử lý socket ${mbSocket}` };
      }
    }
    return { compatible: true };
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-end mb-8">
            <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight leading-[1.2]">PC Configurator</h2>
                <p className="text-slate-500">Tự tay thiết kế bộ máy trong mơ với độ chính xác tuyệt đối.</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setSelectedParts({})} className="gap-2">
                <RefreshCw className="w-4 h-4" /> Reset
            </Button>
          </div>

          <div className="space-y-3">
            {BUILDER_STEPS.map((step, i) => {
              const selected = selectedParts[step.category];
              return (
                <div key={step.category}>
                  <button 
                    onClick={() => setActiveCategory(prev => prev === step.category ? null : step.category)}
                    className={`w-full flex items-center justify-between p-6 bg-white border rounded-[1.5rem] transition-all hover:shadow-md text-left ${
                      activeCategory === step.category 
                        ? 'border-brand-accent ring-4 ring-brand-accent/5' 
                        : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black shrink-0 ${
                        selected ? 'bg-green-50 text-green-600' : 'bg-slate-50 text-slate-400'
                      }`}>
                        {selected ? <CheckCircle className="w-6 h-6" /> : i + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{step.name}</p>
                        <p className={`font-bold text-lg truncate ${selected ? 'text-slate-900' : 'text-slate-300'}`}>
                          {selected ? selected.name : 'Chọn linh kiện...'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {selected && <p className="font-black text-brand-accent">{selected.price.toLocaleString()} đ</p>}
                      <ChevronRight className={`w-5 h-5 text-slate-300 transition-transform ${activeCategory === step.category ? 'rotate-90' : ''}`} />
                    </div>
                  </button>

                  {activeCategory === step.category && (
                    <div className="mt-4 p-6 bg-slate-50 border border-slate-200 rounded-[1.5rem] grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in overflow-hidden shadow-inner">
                      {INVENTORY.filter(p => p.category === step.category).map(p => {
                        const { compatible, reason } = isCompatible(p);
                        return (
                          <div 
                            key={p.id} 
                            onClick={() => compatible && handleSelect(p)}
                            className={`p-4 bg-white border rounded-2xl flex items-center gap-4 transition-all ${
                              compatible ? 'border-slate-100 hover:border-brand-accent hover:shadow-sm cursor-pointer' : 'opacity-40 cursor-not-allowed border-red-100'
                            }`}
                          >
                            <img src={p.image} className="w-14 h-14 rounded-xl object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-sm text-slate-900 truncate leading-tight">{p.name}</p>
                              <p className="text-xs text-brand-accent font-black">{p.price.toLocaleString()} đ</p>
                              {!compatible && <p className="text-[10px] text-red-500 font-bold mt-1">! {reason}</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-24">
            <h3 className="text-2xl font-black mb-8 tracking-tight">Cấu hình của bạn</h3>
            <div className="space-y-4 mb-10">
              {BUILDER_STEPS.map(step => (
                <div key={step.category} className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                  <span className="text-slate-500">{step.name}</span>
                  <span className={`font-bold truncate max-w-[150px] ${selectedParts[step.category] ? 'text-white' : 'text-slate-700'}`}>
                    {selectedParts[step.category]?.name || '--'}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="pt-8 border-t border-white/10 mb-8">
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Giá trị bộ máy</p>
                <p className="text-4xl font-black text-brand-accent">{totalPrice.toLocaleString()} đ</p>
            </div>

            <Button 
                className="w-full py-5 text-lg" 
                disabled={Object.keys(selectedParts).length < 3}
                onClick={() => onComplete(Object.values(selectedParts))}
            >
                Hoàn tất & Mua ngay
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- VIEWS ---
const HomeView = ({ setView }: { setView: (v: ViewState) => void }) => (
  <div className="animate-fade-in">
    <div className="hero-gradient py-32 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-brand-accent rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
            <Sparkles className="w-3 h-3" /> New Intel 14th Gen In Stock
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight leading-[1.2]">
          Kỷ nguyên <br/><span className="text-brand-accent">Hiệu năng mới</span>
        </h1>
        <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          NexusPC mang đến những linh kiện phần cứng cao cấp nhất cùng hệ thống tư vấn thông minh AI Gemini.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" onClick={() => setView('SHOP')}>Khám phá Catalogue</Button>
          <Button variant="outline" size="lg" onClick={() => setView('BUILDER')}>Tự build máy ngay</Button>
        </div>
      </div>
    </div>

    {/* Brand Mini-About */}
    <div className="max-w-7xl mx-auto py-24 px-4">
        <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent opacity-20 blur-[100px]"></div>
            <div className="lg:w-1/2 relative z-10">
                <span className="text-brand-accent font-black uppercase tracking-widest text-xs mb-4 block">Về chúng tôi</span>
                <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">Sứ mệnh nâng tầm <br/>trải nghiệm công nghệ</h2>
                <p className="text-slate-400 mb-8 leading-relaxed text-lg">Hành trình từ một garage nhỏ đến biểu tượng build PC cao cấp. Chúng tôi cam kết mang những cỗ máy mạnh mẽ nhất đến mọi game thủ và chuyên gia sáng tạo.</p>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={() => setView('ABOUT')}>Tìm hiểu thêm</Button>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4 relative z-10">
                <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm">
                    <p className="text-3xl font-black text-brand-accent mb-2">100%</p>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Chính hãng</p>
                </div>
                <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm">
                    <p className="text-3xl font-black text-brand-accent mb-2">24/7</p>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Hỗ trợ kỹ thuật</p>
                </div>
            </div>
        </div>
    </div>
    
    <div className="max-w-7xl mx-auto py-24 px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group">
         <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-accent group-hover:text-white transition-all"><Cpu className="w-7 h-7" /></div>
         <h3 className="text-2xl font-bold mb-4">Linh kiện Chính hãng</h3>
         <p className="text-slate-500 text-sm leading-relaxed">Cam kết 100% sản phẩm từ các thương hiệu hàng đầu: ASUS, MSI, Gigabyte, Intel, AMD.</p>
      </div>
      <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group">
         <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-accent group-hover:text-white transition-all"><Bot className="w-7 h-7" /></div>
         <h3 className="text-2xl font-bold mb-4">Tư vấn AI thông minh</h3>
         <p className="text-slate-500 text-sm leading-relaxed">Sử dụng sức mạnh của Google Gemini AI để thiết kế bộ máy tối ưu cho ngân sách của bạn.</p>
      </div>
      <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group">
         <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-accent group-hover:text-white transition-all"><Truck className="w-7 h-7" /></div>
         <h3 className="text-2xl font-bold mb-4">Giao hàng Siêu tốc</h3>
         <p className="text-slate-500 text-sm leading-relaxed">Hệ thống kho bãi rộng khắp giúp đơn hàng đến tay bạn chỉ trong vòng 24-48 giờ.</p>
      </div>
    </div>
  </div>
);

// --- MAIN APP ---
function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const addBuildToCart = (parts: Product[]) => {
    parts.forEach(p => addToCart(p));
    setView('CART');
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-bg text-slate-900 font-sans selection:bg-brand-accent selection:text-white">
      <Header view={view} setView={setView} cartCount={cartCount} />
      
      <main className="min-h-[80vh]">
        {view === 'HOME' && <HomeView setView={setView} />}
        {view === 'SHOP' && (
            <div className="max-w-7xl mx-auto py-16 px-4 animate-fade-in">
                <h2 className="text-5xl font-black text-slate-900 mb-12 tracking-tight">Catalogue</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {INVENTORY.map(p => (
                    <ProductCard 
                        key={p.id} 
                        product={p} 
                        onAddToCart={() => addToCart(p)} 
                        onViewDetails={() => { setSelectedProduct(p); setView('PRODUCT_DETAIL'); }} 
                    />
                  ))}
                </div>
            </div>
        )}
        
        {view === 'PRODUCT_DETAIL' && selectedProduct && (
            <div className="max-w-7xl mx-auto py-16 px-4 animate-fade-in">
                <button onClick={() => setView('SHOP')} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 mb-12 font-bold transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Quay lại Catalogue
                </button>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div className="bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm aspect-square">
                        <img src={selectedProduct.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-4">{selectedProduct.category}</span>
                        <h1 className="text-5xl font-black text-slate-900 mb-6 leading-[1.2] tracking-tight">{selectedProduct.name}</h1>
                        <p className="text-3xl font-black text-brand-accent mb-8">{selectedProduct.price.toLocaleString()} đ</p>
                        <div className="space-y-8 mb-12">
                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-sm uppercase text-slate-400 mb-2">Thông số tóm tắt</h4>
                                <p className="text-lg font-bold text-slate-700">{selectedProduct.specs}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm uppercase text-slate-400 mb-2">Mô tả sản phẩm</h4>
                                <p className="text-slate-500 leading-relaxed">{selectedProduct.description}</p>
                            </div>
                        </div>
                        <Button size="lg" onClick={() => addToCart(selectedProduct)}>Thêm vào giỏ</Button>
                    </div>
                </div>
            </div>
        )}
        
        {view === 'BUILDER' && <PCBuilderView onComplete={addBuildToCart} />}
        {view === 'ABOUT' && <AboutView />}
        
        {view === 'CART' && (
            <div className="max-w-4xl mx-auto py-20 px-4 animate-fade-in min-h-[70vh]">
                <h2 className="text-4xl font-black text-slate-900 mb-12 tracking-tight leading-[1.2]">Giỏ hàng của bạn</h2>
                {cart.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-[2.5rem] border border-slate-100">
                        <ShoppingCart className="w-12 h-12 text-slate-200 mx-auto mb-6" />
                        <p className="text-slate-400 mb-8 font-medium">Giỏ hàng đang trống.</p>
                        <Button onClick={() => setView('SHOP')}>Mua sắm ngay</Button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {cart.map(item => (
                            <div key={item.id} className="p-6 bg-white border border-slate-100 rounded-[2rem] flex items-center justify-between shadow-sm">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-50">
                                        <img src={item.image} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{item.name}</p>
                                        <p className="text-brand-accent font-bold text-sm">{item.price.toLocaleString()} đ (x{item.quantity})</p>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                        <div className="mt-12 p-10 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row justify-between items-center gap-8">
                            <div>
                                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Tổng cộng</p>
                                <p className="text-4xl font-black text-brand-accent">{cartTotal.toLocaleString()} đ</p>
                            </div>
                            <Button className="px-12 py-5 text-lg">Thanh toán</Button>
                        </div>
                    </div>
                )}
            </div>
        )}
      </main>

      <footer className="bg-slate-900 text-white py-20 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Monitor className="w-6 h-6 text-brand-accent" />
              <span className="text-2xl font-black tracking-tight">NexusPC</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Dẫn đầu công nghệ build PC tại Việt Nam với sự hỗ trợ của trí tuệ nhân tạo. Mang lại trải nghiệm hoàn hảo cho mọi nhu cầu.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-accent transition-colors cursor-pointer"><Facebook className="w-5 h-5" /></div>
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-accent transition-colors cursor-pointer"><Instagram className="w-5 h-5" /></div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Liên kết nhanh</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('SHOP')}>Sản phẩm</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('BUILDER')}>Tự build PC</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('ABOUT')}>Giới thiệu</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Hỗ trợ</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Chính sách vận chuyển</li>
              <li className="hover:text-white cursor-pointer transition-colors">Hướng dẫn mua hàng</li>
              <li className="hover:text-white cursor-pointer transition-colors">Trả góp 0%</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Liên hệ</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex gap-3"><MapPin className="w-4 h-4 text-brand-accent shrink-0" /> 123 Đường Công Nghệ, Quận 1, TP.HCM</li>
              <li className="flex gap-3"><Phone className="w-4 h-4 text-brand-accent shrink-0" /> 1900 1234</li>
            </ul>
          </div>
        </div>
      </footer>

      <AIChatWidget inventory={INVENTORY} />
    </div>
  );
}

export default App;
