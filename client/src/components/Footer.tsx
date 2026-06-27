import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">WELLZA</h3>
            <p className="opacity-90">
              Профессиональный пошив второго слоя одежды с гарантией качества
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Контакты</h4>
            <div className="space-y-3 opacity-90">
              <div className="flex items-start gap-2">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>+996 999 873 941</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>
                  Заводской переулок, 4<br />
                  Бишкек, 720024
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Режим работы</h4>
            <div className="space-y-2 opacity-90">
              <p>Пн-Пт: 9:00 - 18:00</p>
              <p>Сб: 10:00 - 16:00</p>
              <p>Вс: Выходной</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-75">
          <p>&copy; 2026 WELLZA. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
