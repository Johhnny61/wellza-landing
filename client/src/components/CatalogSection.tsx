import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import product1 from "@assets/stock_images/professional_clothin_ce4784b3.jpg";
import product2 from "@assets/stock_images/professional_clothin_f5522022.jpg";
import product3 from "@assets/stock_images/professional_clothin_2ee9e94d.jpg";
import fabric1 from "@assets/stock_images/fabric_texture_close_1590a925.jpg";
import fabric2 from "@assets/stock_images/fabric_texture_close_3de7c0a0.jpg";
import fabric3 from "@assets/stock_images/fabric_texture_close_4f788630.jpg";

const products = [
  {
    id: 1,
    title: "Утепленная куртка",
    category: "Куртки",
    image: product1,
    description: "Качественная утепленная куртка для холодного сезона"
  },
  {
    id: 2,
    title: "Жилет утепленный",
    category: "Жилеты",
    image: product2,
    description: "Практичный жилет для работы и отдыха"
  },
  {
    id: 3,
    title: "Ветровка спортивная",
    category: "Куртки",
    image: product3,
    description: "Легкая и удобная ветровка для активного отдыха"
  },
  {
    id: 4,
    title: "Материал премиум",
    category: "Материалы",
    image: fabric1,
    description: "Высококачественные материалы для пошива"
  },
  {
    id: 5,
    title: "Утеплитель",
    category: "Материалы",
    image: fabric2,
    description: "Современные утеплители для одежды"
  },
  {
    id: 6,
    title: "Фурнитура",
    category: "Материалы",
    image: fabric3,
    description: "Качественная фурнитура для одежды"
  }
];

const categories = ["Все", "Куртки", "Жилеты", "Материалы"];

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState("Все");

  const filteredProducts = activeCategory === "Все" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="catalog" className="py-20 lg:py-32 bg-accent/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Наша продукция
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            Широкий ассортимент качественной одежды и материалов
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "secondary" : "outline"}
              onClick={() => setActiveCategory(category)}
              data-testid={`button-filter-${category.toLowerCase()}`}
              className="px-6"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`card-product-${product.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                  {product.category}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-2 text-foreground">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {product.description}
                </p>
                <Button 
                  variant="outline" 
                  className="w-full"
                  data-testid={`button-learn-more-${product.id}`}
                  onClick={() => console.log(`Узнать больше: ${product.title}`)}
                >
                  Узнать больше
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
