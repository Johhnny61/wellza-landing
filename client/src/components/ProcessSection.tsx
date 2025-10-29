import { Card, CardContent } from "@/components/ui/card";
import { Camera, Ruler, Scissors, Send, ShoppingBag, Factory, BadgeCheck, Truck } from "lucide-react";

const steps = [
  {
    icon: Camera,
    title: "Ваша модель",
    description: "Вы отправляете фотографии желаемой модели",
    number: "01"
  },
  {
    icon: Ruler,
    title: "Разработка лекала",
    description: "Конструкторы разрабатывают лекала вашей модели",
    number: "02"
  },
  {
    icon: Scissors,
    title: "Пошив образца",
    description: "Наш технолог шьёт пробный образец",
    number: "03"
  },
  {
    icon: Send,
    title: "Отправка образца",
    description: "Мы отправляем Вам образец для утверждения",
    number: "04"
  },
  {
    icon: ShoppingBag,
    title: "Закупка ткани",
    description: "Закупаем ткани, фурнитуры с Вашим онлайн-участием",
    number: "05"
  },
  {
    icon: Factory,
    title: "Пошив партии",
    description: "Запуск производства под контролем наших технологов",
    number: "06"
  },
  {
    icon: BadgeCheck,
    title: "Контроль качества",
    description: "Отдел ОТК проверяет на брак и готовит к отправке товар",
    number: "07"
  },
  {
    icon: Truck,
    title: "Отправка партии",
    description: "Партия продукции отправляется клиенту",
    number: "08"
  }
];

export default function ProcessSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Этапы работы
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            От идеи до готового изделия — проверенный процесс
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className="h-full hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`step-${index}`}
            >
              <CardContent className="p-6">
                <div className="mb-4">
                  <span className="text-5xl font-heading font-bold text-secondary/20">
                    {step.number}
                  </span>
                </div>
                <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-primary/10">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
