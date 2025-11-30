import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Catalog() {
  const [filter, setFilter] = useState<"all" | "gloves" | "jackets" | "pants">("all");

  const filteredProducts = filter === "all" 
    ? products 
    : products.filter(p => p.category === filter);

  const categories = [
    { id: "all", label: "Todos" },
    { id: "gloves", label: "Guantes" },
    { id: "jackets", label: "Chaquetas" },
    { id: "pants", label: "Pantalones" },
  ];

  return (
    <Layout>
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Catálogo Completo</h1>
          <p className="text-muted-foreground max-w-2xl">
            Explore nuestra colección de equipamiento técnico certificado. Utilice los filtros para encontrar guantes, chaquetas o pantalones específicos.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={filter === cat.id ? "default" : "outline"}
              onClick={() => setFilter(cat.id as any)}
              className={`rounded-none px-6 border-input ${
                filter === cat.id 
                  ? "bg-primary text-white hover:bg-primary/90" 
                  : "hover:border-primary hover:text-primary bg-transparent"
              }`}
            >
              {filter === cat.id && <Check className="mr-2 h-4 w-4" />}
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 border border-dashed border-border">
            <p className="text-muted-foreground">No se encontraron productos en esta categoría.</p>
          </div>
        )}
        
        {/* Bottom CTA */}
        <div className="mt-20 bg-primary text-white p-8 md:p-12 text-center">
           <h3 className="text-2xl font-bold mb-4">¿No encuentras lo que buscas?</h3>
           <p className="text-slate-300 mb-6 max-w-xl mx-auto">
             Disponemos de un catálogo extendido bajo pedido. Contáctanos para consultar por modelos específicos o desarrollos a medida.
           </p>
           <Button 
             variant="outline" 
             className="border-white text-white hover:bg-white hover:text-primary rounded-none"
             onClick={() => window.open("https://wa.me/1234567890", "_blank")}
           >
             Contactar Asesor
           </Button>
        </div>
      </div>
    </Layout>
  );
}
