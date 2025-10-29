import { Award, Users, TrendingUp, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Award,
    title: "Опыт",
    description: "Многолетний опыт в производстве качественной одежды"
  },
  {
    icon: Users,
    title: "Команда",
    description: "Профессиональные мастера своего дела"
  },
  {
    icon: TrendingUp,
    title: "Качество",
    description: "Современное оборудование и технологии"
  },
  {
    icon: Shield,
    title: "Гарантия",
    description: "Гарантия качества на всю продукцию"
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            О компании
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Швейная фабрика <span className="font-semibold text-secondary">WELLZA</span> специализируется на профессиональном пошиве второго слоя одежды
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-secondary/10">
                  <feature.icon className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-accent/30 rounded-lg p-8 md:p-12">
          <p className="text-lg md:text-xl text-foreground leading-relaxed text-center">
            Мы предлагаем полный цикл производства от разработки дизайна до готового изделия. 
            Наша специализация — второй слой одежды: куртки, жилеты, утепленная одежда. 
            Используем только качественные материалы и современное оборудование для создания 
            продукции, которая служит годами.
          </p>
        </div>
      </div>
    </section>
  );
}
