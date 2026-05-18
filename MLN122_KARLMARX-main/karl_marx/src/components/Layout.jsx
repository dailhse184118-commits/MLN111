
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ChevronDown, Anchor } from 'lucide-react';

const NavItem = ({ to, children, active }) => (
  <Link
    to={to}
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
      active 
        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' 
        : 'text-slate-400 hover:text-emerald-300 hover:bg-white/5'
    }`}
  >
    {children}
  </Link>
);

const Header = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-emerald-500 p-2 rounded-lg group-hover:bg-emerald-400 transition-colors">
            <Anchor size={20} className="text-black" />
          </div>
          <span className="font-bold text-lg text-slate-100 tracking-wide">MLN111_<span className="text-emerald-500">Đại Hoàng Nguyên Giang Hân</span></span>
        </Link>

        <nav className="hidden md:flex gap-1">
          <NavItem to="/" active={path === '/'}>Vấn đề</NavItem>
          <NavItem to="/vandung" active={path === '/vandung'}>Vận dụng</NavItem>
          <NavItem to="/lyluan" active={path === '/lyluan'}>Lý luận</NavItem>
          <NavItem to="/vandung" active={path === '/vandung'}>Vận dụng</NavItem>
          <NavItem to="/tacdong" active={path === '/tacdong'}>Tác động</NavItem>
          <NavItem to="/nhanxet" active={path === '/nhanxet'}>Nhận xét</NavItem>
          <NavItem to="/minigame" active={path === '/minigame'}>Minigame</NavItem>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="py-6 text-center border-t border-white/5 text-slate-600 text-xs">
    © 2026 Nhóm Đại Hoàng Nguyên Giang Hân
  </footer>
);

const Layout = ({ children }) => {
  return (
    <div className=" bg-[#0a0a0a] text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#0a0a0a] to-[#0a0a0a] -z-10" />
      <Header />
      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-[calc(100vh-60px)]">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;