import { Product } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-card border border-border hover:border-secondary/50 transition-all duration-300 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md">
      {/* Image Container */}
      <div className="relative aspect-square bg-white overflow-hidden p-4">
        {product.featured && (
          <Badge className="absolute top-3 left-3 z-10 bg-secondary text-white hover:bg-secondary rounded-none uppercase text-[10px] tracking-wider font-bold">
            Destacado
          </Badge>
        )}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-sm">
            {product.code}
          </span>
          <span className="text-xs font-medium text-secondary uppercase tracking-wide">
            {product.type}
          </span>
        </div>
        
        <h3 className="font-bold text-lg leading-tight mb-2 text-primary group-hover:text-secondary transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-4 border-t border-border/50">
          <div className="flex flex-wrap gap-1 mb-4">
            {product.sizes.map((size) => (
              <span 
                key={size} 
                className="text-[10px] font-bold text-muted-foreground border border-border px-1.5 py-0.5 min-w-[24px] text-center"
              >
                {size}
              </span>
            ))}
          </div>
          
          <Link href={`/catalogo`}> 
            {/* In a real app, this might go to a detail page, but prompt asks to go to catalog or detail. 
                Since I don't have a specific detail page design in prompt, I'll make it link to catalog or open a modal? 
                Prompt says: "Botón: 'Ver Detalles' -> que lleve a la página Catálogo" for home cards. 
                Wait, prompt says "Página Independiente: CATÁLOGO... Botón CTA: 'Consultar disponibilidad'".
                I'll make this button generic "Consultar"
            */}
            <Button className="w-full rounded-none bg-primary hover:bg-primary/90 group-hover:bg-secondary group-hover:text-white transition-colors">
              Consultar Disponibilidad
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
