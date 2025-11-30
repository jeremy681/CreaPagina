import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/image_1764537774220.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/catalogo", label: "Catálogo" },
    // { href: "/nosotros", label: "Sobre Nosotros" }, // Keep simple for now as requested
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl md:text-2xl tracking-tighter text-primary">
              <img src={logoImage} alt="NIGHTRACCON" className="h-10 w-10 object-contain rounded-sm" />
              <span><span className="text-secondary">NIGHT</span>RACCON</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={`text-sm font-medium transition-colors hover:text-secondary ${
                    location === link.href ? "text-secondary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
             <Button 
              variant="default" 
              className="bg-secondary hover:bg-secondary/90 text-white rounded-none font-medium"
              onClick={() => window.open("https://wa.me/1234567890", "_blank")}
             >
              Solicitar Lista de Precios
             </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 absolute w-full">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a
                    className={`text-lg font-medium ${
                      location === link.href ? "text-secondary" : "text-foreground"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </Link>
              ))}
              <Button 
                className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none mt-4"
                onClick={() => window.open("https://wa.me/1234567890", "_blank")}
              >
                Solicitar Lista de Precios
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground border-t border-border/10">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-white">
                 <img src={logoImage} alt="NIGHTRACCON" className="h-10 w-10 object-contain rounded-sm border border-white/10" />
                <span><span className="text-secondary">NIGHT</span>RACCON</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Distribuidor mayorista líder en equipamiento de seguridad para motociclistas. Certificación europea y stock permanente.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="#" className="text-muted-foreground hover:text-secondary transition-colors"><Facebook size={20}/></a>
                <a href="#" className="text-muted-foreground hover:text-secondary transition-colors"><Instagram size={20}/></a>
                <a href="#" className="text-muted-foreground hover:text-secondary transition-colors"><Linkedin size={20}/></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-white mb-4">Navegación</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/"><a className="hover:text-secondary transition-colors">Inicio</a></Link></li>
                <li><Link href="/catalogo"><a className="hover:text-secondary transition-colors">Catálogo Completo</a></Link></li>
                <li><Link href="/"><a className="hover:text-secondary transition-colors">Sobre Nosotros</a></Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-white mb-4">Contacto</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-secondary mt-0.5 shrink-0" />
                  <span>Av. Industrial 1234, Parque Logístico Norte, Ciudad.</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-secondary shrink-0" />
                  <span>+54 11 1234-5678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-secondary shrink-0" />
                  <span>ventas@nightraccon.com</span>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-bold text-white mb-4">Legales</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-secondary transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Política de Devoluciones</a></li>
              </ul>
            </div>

          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} NIGHTRACCON B2B. Todos los derechos reservados. Venta exclusiva a distribudores.
          </div>
        </div>
      </footer>
    </div>
  );
}
