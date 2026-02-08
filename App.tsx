
import React, { useState, useEffect } from 'react';
// Add MapPin to imports
import { Menu, X, ChevronLeft, ChevronRight, Search, Phone, Mail, Clock, Facebook, Youtube, Instagram, Twitter, MessageCircle, MapPin } from 'lucide-react';
import * as Icons from 'lucide-react';
import { NAV_LINKS, PRODUCTS, CORE_VALUES, ADVANTAGES, BLOG_POSTS, PARTNER_LOGOS, COLORS } from './constants';

const TopBar = () => (
  <div className="bg-[#ed1c24] text-white py-2 text-xs md:text-sm">
    <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-2">
      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        <div className="flex items-center gap-1.5 uppercase font-semibold">
          <Mail size={14} /> GMAIL: info@thienphu.com
        </div>
        <div className="flex items-center gap-1.5 uppercase font-semibold border-l border-white/20 pl-4">
          <Clock size={14} /> 08:00 - 17:00
        </div>
        <div className="flex items-center gap-1.5 uppercase font-bold border-l border-white/20 pl-4">
          <Phone size={14} /> +84961233599
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-4 border-r border-white/20 pr-4 mr-4">
          <span className="hover:underline cursor-pointer">Giảm Giá</span>
          <span className="hover:underline cursor-pointer">Chính Sách</span>
        </div>
        <div className="flex gap-3">
          <Facebook size={16} className="cursor-pointer hover:scale-110 transition-transform" />
          <Instagram size={16} className="cursor-pointer hover:scale-110 transition-transform" />
          <Twitter size={16} className="cursor-pointer hover:scale-110 transition-transform" />
          <Mail size={16} className="cursor-pointer hover:scale-110 transition-transform" />
        </div>
      </div>
    </div>
  </div>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
      {!isScrolled && <TopBar />}
      
      <div className="bg-white/95 backdrop-blur-md relative overflow-hidden" style={{ backgroundImage: 'linear-gradient(to right, #f8f8f8 1px, transparent 1px)', backgroundSize: '10px 100%' }}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center py-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center text-white p-1">
              <div className="border-2 border-white rounded-full w-full h-full flex items-center justify-center font-bold text-xl">MD</div>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-blue-700 font-bold uppercase tracking-widest leading-none">Công Nghệ Chế Tạo Máy</span>
              <span className="text-2xl font-black text-gray-900 leading-tight">MInh Đức</span>
            </div>
          </div>

          {/* Desktop Navigation (centered) */}
          <nav className="hidden xl:flex items-center flex-1 justify-center">
            <ul className="flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm font-bold text-gray-800 hover:text-blue-700 transition-colors uppercase tracking-tight">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right side actions (search) */}
          <div className="hidden xl:flex items-center gap-4">
            <Search size={20} className="text-blue-700 cursor-pointer hover:scale-110 transition-transform" />
          </div>

          {/* Mobile Toggle */}
          <button className="xl:hidden text-gray-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-40 xl:hidden transition-transform duration-300 transform ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8 pt-24 space-y-6 overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2 uppercase">
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

const FloatingActions = () => (
  <div className="fixed left-4 bottom-10 z-[60] flex flex-col gap-3">
    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform group relative">
      <Mail size={24} />
      <span className="absolute left-14 bg-white text-blue-500 px-3 py-1 rounded shadow-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Gửi Email</span>
    </div>
    <div className="w-12 h-12 bg-[#0084ff] text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform group relative">
      <MessageCircle size={24} />
      <span className="absolute left-14 bg-white text-blue-500 px-3 py-1 rounded shadow-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Chat Zalo</span>
    </div>
    <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform group relative animate-bounce">
      <Phone size={24} />
      <span className="absolute left-14 bg-white text-red-600 px-3 py-1 rounded shadow-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">0961.233.599</span>
    </div>
  </div>
);

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070" 
          alt="Machine Production" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      {/* Navigation Arrows */}
      <button className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center z-20 backdrop-blur-sm transition-all hidden md:flex">
        <ChevronLeft size={32} />
      </button>
      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center z-20 backdrop-blur-sm transition-all hidden md:flex">
        <ChevronRight size={32} />
      </button>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
        <div className="max-w-3xl">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-4 text-blue-400">Thiết kế - Chế tạo</h2>
          <h1 className="text-4xl md:text-7xl font-black leading-tight mb-8 uppercase drop-shadow-lg">
            Hệ thống tự động <br/> 
            <span className="text-white border-b-8 border-red-600">Bền bỉ - Hiệu quả</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-gray-200 max-w-xl font-medium">
            Chúng tôi cung cấp giải pháp máy móc công nghiệp hiện đại giúp doanh nghiệp bứt phá năng suất lao động.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded font-bold uppercase tracking-wider transition-all shadow-xl shadow-red-900/20">
              Xem Sản Phẩm
            </button>
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded font-bold uppercase tracking-wider transition-all shadow-xl shadow-blue-900/20">
              Tư Vấn Ngay
            </button>
          </div>
        </div>
      </div>

      {/* Sale Sticker Bottom Right */}
      <div className="absolute bottom-10 right-10 z-20 animate-pulse hidden md:block">
        <div className="bg-red-600 text-white p-4 rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-2xl border-4 border-white transform rotate-12">
          <span className="text-[10px] font-bold uppercase leading-none">Giảm đến</span>
          <span className="text-2xl font-black leading-none">20%</span>
          <span className="text-[10px] font-bold uppercase leading-none">Mùa Hè</span>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section id="about" className="py-24 overflow-hidden">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-10 right-10 w-64 h-64 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          
          <div className="relative bg-blue-700 rounded-[2rem] p-4 lg:p-8 overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1504917595217-d4dc5fee1227?auto=format&fit=crop&q=80&w=800" 
              className="rounded-[1.5rem] w-full object-cover shadow-2xl transition-transform group-hover:scale-105 duration-700"
              alt="Factory"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-blue-900/40 to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <p className="text-5xl font-black mb-1">CUNG CẤP</p>
              <div className="w-20 h-2 bg-red-600"></div>
            </div>
          </div>
        </div>
        
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-0.5 bg-red-600"></div>
            <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Về chúng tôi</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 uppercase leading-tight">
            MInh Đức - Đỉnh cao <br/> <span className="text-blue-700">Cơ khí chế tạo</span>
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Với bề dày kinh nghiệm trong lĩnh vực tự động hóa, MInh Đức cam kết mang đến những sản phẩm máy móc có độ bền vượt trội, dễ dàng vận hành và bảo trì.
          </p>
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div className="border-l-4 border-blue-700 pl-4">
              <h4 className="text-xl font-bold text-gray-900 uppercase mb-2">Chất lượng</h4>
              <p className="text-sm text-gray-500">Mọi linh kiện đều nhập khẩu từ các thương hiệu hàng đầu thế giới.</p>
            </div>
            <div className="border-l-4 border-red-600 pl-4">
              <h4 className="text-xl font-bold text-gray-900 uppercase mb-2">Tiến độ</h4>
              <p className="text-sm text-gray-500">Cam kết hoàn thành dự án đúng thời hạn đã thỏa thuận.</p>
            </div>
          </div>
          <button className="bg-gray-900 text-white px-8 py-4 rounded font-bold uppercase hover:bg-blue-700 transition-colors">
            Khám phá quy trình sản xuất
          </button>
        </div>
      </div>
    </div>
  </section>
);

const ProductSection = () => (
  <section id="products" className="py-24 bg-gray-50">
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase">Sản phẩm tiêu biểu</h2>
        <div className="w-24 h-2 bg-red-600 mx-auto mb-6"></div>
        <p className="text-gray-500 max-w-2xl mx-auto font-medium">Chúng tôi chuyên sâu trong các dòng máy chiết rót, đóng gói và dây chuyền sản xuất tự động cho ngành thực phẩm, dược phẩm và mỹ phẩm.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map(prod => (
          <div key={prod.id} className="bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all group border border-gray-100 overflow-hidden">
            <div className="relative overflow-hidden aspect-square">
              <img src={prod.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={prod.name} />
              <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded uppercase">Hot</div>
            </div>
            <div className="p-6">
              <p className="text-blue-700 text-xs font-bold uppercase mb-2">{prod.category}</p>
              <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase group-hover:text-blue-700 transition-colors">{prod.name}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-6">{prod.description}</p>
              <button className="w-full border-2 border-gray-900 text-gray-900 py-2 font-bold uppercase text-xs hover:bg-gray-900 hover:text-white transition-all">
                Xem chi tiết
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-950 text-white pt-24 pb-12 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-blue-700 to-red-600"></div>
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white p-1 border border-white">
              <span className="font-bold text-lg">MD</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] text-blue-400 font-bold uppercase leading-none">Công Nghệ Chế Tạo</span>
              <span className="text-xl font-black leading-tight">MInh Đức</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Đối tác chiến lược trong lĩnh vực tự động hóa sản xuất tại Việt Nam. Cam kết công nghệ dẫn đầu, phục vụ tận tâm.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
              <Facebook size={16} />
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
              <Youtube size={16} />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 uppercase tracking-widest">Liên kết nhanh</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            {NAV_LINKS.map(link => (
              <li key={link.name}><a href={link.href} className="hover:text-blue-500 transition-colors uppercase">{link.name}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 uppercase tracking-widest">Dịch vụ</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-blue-500 transition-colors">Tư vấn giải pháp tự động hóa</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">Thiết kế máy theo yêu cầu</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">Bảo trì hệ thống nhà máy</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">Cung cấp linh kiện chính hãng</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 uppercase tracking-widest">Liên hệ</h4>
          <ul className="space-y-6 text-gray-400 text-sm">
            <li className="flex items-start gap-4">
              <MapPin className="text-red-600 shrink-0" size={20} />
              <span>Số 12, Đường số 3, KDC Vĩnh Lộc, P. Bình Hưng Hòa B, Q. Bình Tân, TP. HCM</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="text-red-600 shrink-0" size={20} />
              <span className="font-bold text-white">0961.233.599</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="text-red-600 shrink-0" size={20} />
              <span>congnghemaythienphu@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="pt-12 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] uppercase font-bold tracking-widest gap-4">
      <p>© 2024 CÔNG TY TNHH CÔNG NGHỆ CHẾ TẠO MÁY MInh Đức. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Bảo mật</a>
          <a href="#" className="hover:text-white">Điều khoản</a>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="bg-white min-h-screen scroll-smooth select-none">
      <Header />
      <FloatingActions />
      <main>
        <Hero />
        <AboutSection />
        <ProductSection />
        {/* Placeholder for other sections to match complexity */}
        <section className="py-24 bg-blue-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-black mb-8 uppercase">Hệ thống máy đóng gói chuyên nghiệp</h2>
            <p className="text-xl mb-12 opacity-90 max-w-3xl mx-auto">Chúng tôi cung cấp đầy đủ các dòng máy từ thủ công đến tự động hoàn toàn, phù hợp with mọi quy mô sản xuất của khách hàng.</p>
            <button className="bg-white text-blue-700 px-12 py-5 rounded-full font-bold uppercase shadow-2xl hover:bg-gray-100 transition-all scale-110">
              Liên hệ tư vấn báo giá ngay
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
