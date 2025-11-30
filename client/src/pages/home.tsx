import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Truck, ShieldCheck, Box, MessageSquare } from "lucide-react";
import heroVideo from "@assets/indumentaria (1)_1764539248734.mp4";

export default function Home() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[700px] flex items-center overflow-hidden bg-primary">
        {/* Background Video with Overlay */}
        <div className="absolute inset-0 z-0">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 pt-16">
          <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-block bg-secondary text-white px-3 py-1 text-xs font-bold tracking-widest uppercase mb-2">
              B2B Only
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[1.1]">
              Equipamiento Certificado para <span className="text-secondary">Distribuidores</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
              Guantes, chaquetas y pantalones para motociclistas con estándares europeos. Abastecimiento exclusivo para negocios y revendedores.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/catalogo">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-none text-lg px-8 h-14">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white hover:text-primary rounded-none text-lg px-8 h-14 bg-transparent"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Solicitar Cotización
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Certificación Europea", desc: "Productos homologados CE para máxima seguridad." },
              { icon: Box, title: "Producción en Serie", desc: "Capacidad de abastecimiento para grandes volúmenes." },
              { icon: CheckCircle2, title: "Stock Constante", desc: "Reposición inmediata para tu negocio." },
              { icon: Truck, title: "Envíos Internacionales", desc: "Logística eficiente a todo el país y la región." },
            ].map((benefit, i) => (
              <div key={i} className="flex flex-col items-start p-6 bg-white border border-border hover:border-secondary/30 transition-colors shadow-sm group">
                <div className="p-3 bg-primary/5 text-primary mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                  <benefit.icon size={32} />
                </div>
                <h3 className="font-bold text-xl mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-50 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Catálogo Destacado</h2>
              <p className="text-muted-foreground">Los productos más solicitados por nuestros distribuidores.</p>
            </div>
            <Link href="/catalogo">
              <Button variant="link" className="text-secondary font-bold text-lg p-0 hover:text-primary transition-colors">
                Ver todo el catálogo <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                ¿Interesado en distribuir nuestros productos?
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Únete a nuestra red de distribuidores y accede a precios mayoristas exclusivos. 
                Completa el formulario y un asesor comercial se pondrá en contacto contigo en menos de 24 horas.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-secondary flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Atención Directa</h4>
                    <p className="text-slate-400">Soporte personalizado para tus pedidos</p>
                  </div>
                </div>
                
                <Button 
                  className="w-full md:w-auto bg-[#25D366] hover:bg-[#20BD5C] text-white font-bold py-6 px-8 text-lg rounded-none border-none"
                  onClick={() => window.open("https://wa.me/1234567890", "_blank")}
                >
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Contactar por WhatsApp
                </Button>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 text-foreground shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Formulario de Contacto B2B</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nombre</label>
                    <input className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none" placeholder="Juan Pérez" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Empresa</label>
                    <input className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none" placeholder="Moto Shop S.A." />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Corporativo</label>
                  <input type="email" className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none" placeholder="compras@tunegocio.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Teléfono</label>
                  <input type="tel" className="flex h-10 w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none" placeholder="+54 ..." />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensaje / Consulta</label>
                  <textarea className="flex min-h-[120px] w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none" placeholder="Estoy interesado en recibir la lista de precios de guantes y chaquetas..." />
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-none">
                  Enviar Solicitud
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
