import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhatsAppButton() {
  const whatsappNumber = "996702015911";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 animate-pulse hover:animate-none"
      data-testid="button-whatsapp-float"
    >
      <Button
        size="icon"
        variant="secondary"
        className="h-14 w-14 md:h-16 md:w-16 rounded-full shadow-xl hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-7 w-7 md:h-8 md:w-8" />
      </Button>
    </a>
  );
}
