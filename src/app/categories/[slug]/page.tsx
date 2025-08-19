
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryName = decodeURIComponent(params.slug).replace(/-/g, ' ');

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl md:text-4xl font-bold capitalize">
          {categoryName}
        </h1>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Buscar por ingrediente..." 
            className="pl-10 rounded-full" 
          />
        </div>
      </div>
      <div className="text-center py-20 bg-muted/50 rounded-2xl">
        <p className="text-muted-foreground">Las recetas para la categoría <span className="font-semibold text-foreground">{categoryName}</span> se mostrarán aquí.</p>
      </div>
    </div>
  );
}
