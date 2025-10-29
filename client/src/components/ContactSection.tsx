import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactForm } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

export default function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return await response.json() as { success: boolean; message: string };
    },
    onSuccess: (data) => {
      toast({
        title: "Успешно!",
        description: data.message,
      });
      form.reset();
    },
    onError: (error: any) => {
      // Extract the actual error message from the response
      let errorMessage = "Произошла ошибка при отправке сообщения";
      
      // Error from apiRequest comes in format "statusCode: responseText"
      // where responseText could be JSON string like '{"success":false,"message":"..."}'
      if (error.message) {
        const parts = error.message.split(': ');
        
        // If we have a status code and response text
        if (parts.length >= 2) {
          // Join everything after the first colon (in case message contains colons)
          const responseText = parts.slice(1).join(': ');
          
          try {
            // Try to parse as JSON
            const errorData = JSON.parse(responseText);
            if (errorData.message) {
              errorMessage = errorData.message;
            }
          } catch {
            // If not JSON, use the text as-is
            errorMessage = responseText;
          }
        } else {
          // No status code prefix, use message as-is
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Ошибка",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: ContactForm) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-accent/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Контакты
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            Свяжитесь с нами удобным для вас способом
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <Card>
            <CardContent className="p-6 md:p-8">
              <h3 className="font-heading text-2xl font-semibold mb-6 text-foreground">
                Напишите нам
              </h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            placeholder="Ваше имя"
                            {...field}
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="Телефон"
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            placeholder="Ваше сообщение"
                            rows={5}
                            {...field}
                            data-testid="input-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    variant="secondary"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit-contact"
                  >
                    {contactMutation.isPending ? "Отправка..." : "Отправить сообщение"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="hover-elevate transition-all duration-300">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold mb-1 text-foreground">Адрес</h4>
                  <p className="text-muted-foreground">
                    Заводской переулок, 4<br />
                    Нижняя Ала-Арча с., Свердловский район<br />
                    Бишкек, 720024
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all duration-300">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold mb-1 text-foreground">Телефон</h4>
                  <a 
                    href="tel:+996702015911" 
                    className="text-muted-foreground hover:text-secondary transition-colors"
                    data-testid="link-phone"
                  >
                    +996 702 015 911
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all duration-300">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-chart-3" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold mb-1 text-foreground">WhatsApp</h4>
                  <p className="text-muted-foreground">
                    Пишите нам в любое время
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
