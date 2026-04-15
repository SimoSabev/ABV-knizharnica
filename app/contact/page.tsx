import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0047AB] via-[#003380] to-[#0047AB] py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <Badge className="bg-[#FFA500] text-black mb-4">НА РАЗПОЛОЖЕНИЕ СМЕ</Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Свържете се с нас
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Имате въпроси? Нашият екип е тук, за да ви помогне. Пишете ни или посетете някой от нашите магазини.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-[#E8F0FE] to-[#D4E4F7]">
                    <CardTitle className="text-[#0047AB] text-2xl">Изпратете запитване</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Име *</label>
                          <Input placeholder="Вашето име" className="border-[#0047AB]/20 focus:border-[#0047AB]" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Фамилия *</label>
                          <Input placeholder="Вашата фамилия" className="border-[#0047AB]/20 focus:border-[#0047AB]" />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Email *</label>
                          <Input type="email" placeholder="email@example.com" className="border-[#0047AB]/20 focus:border-[#0047AB]" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Телефон</label>
                          <Input placeholder="0888 123 456" className="border-[#0047AB]/20 focus:border-[#0047AB]" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Тема *</label>
                        <select className="w-full px-3 py-2 border border-[#0047AB]/20 rounded-md focus:border-[#0047AB] focus:ring-[#0047AB]">
                          <option>Изберете тема</option>
                          <option>Запитване за книга</option>
                          <option>Поръчка</option>
                          <option>Доставка</option>
                          <option>Жалба/Препоръка</option>
                          <option>Друго</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Съобщение *</label>
                        <Textarea 
                          placeholder="Напишете вашето съобщение тук..." 
                          rows={5}
                          className="border-[#0047AB]/20 focus:border-[#0047AB]"
                        />
                      </div>

                      <Button className="w-full bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold h-12 text-lg">
                        <Send className="h-5 w-5 mr-2" />
                        Изпрати съобщение
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <Card className="border-[#FFA500] border-2">
                  <CardHeader className="bg-gradient-to-r from-[#FFA500] to-[#FFD700]">
                    <CardTitle className="text-black">Главен магазин</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-[#FFA500] mt-0.5" />
                      <div>
                        <p className="font-medium">ул. "Сан Стефано" №12</p>
                        <p className="text-sm text-muted-foreground">9000 Варна</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-[#FFA500]" />
                      <p className="font-medium">0888 146 896</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#FFA500]" />
                      <p className="text-sm">tehnicheska_vn@abv.bg</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-[#FFA500] mt-0.5" />
                      <div>
                        <p>Пон-Пет: 9:00-19:00</p>
                        <p>Съб: 10:00-16:00</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#0047AB]">Бързи връзки</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-3">
                    <a href="tel:0888146896" className="flex items-center gap-3 p-3 bg-[#E8F0FE] rounded-lg hover:bg-[#0047AB] hover:text-white transition-colors group">
                      <Phone className="h-5 w-5 text-[#0047AB] group-hover:text-white" />
                      <span className="font-medium">Обади се сега</span>
                    </a>
                    <a href="mailto:tehnicheska_vn@abv.bg" className="flex items-center gap-3 p-3 bg-[#E8F0FE] rounded-lg hover:bg-[#0047AB] hover:text-white transition-colors group">
                      <Mail className="h-5 w-5 text-[#0047AB] group-hover:text-white" />
                      <span className="font-medium">Изпрати email</span>
                    </a>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-[#0047AB] to-[#003380] text-white">
                  <CardContent className="p-6 text-center">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-[#FFA500]" />
                    <h3 className="font-bold text-lg mb-2">Имате спешен въпрос?</h3>
                    <p className="text-white/80 text-sm mb-4">
                      Свържете се с нас по телефона за бързи запитвания
                    </p>
                    <p className="text-2xl font-bold text-[#FFA500]">0888 146 896</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* All Stores */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-[#0047AB] mb-8 text-center">
              Всички наши магазини
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Техническа книжарница АБВ", address: "ул. \"Сан Стефано\" №12", phone: "0888 146 896", isMain: true },
                { name: "АБВ Мичурин", address: "бул. „Съборни“ №40", phone: "0882/546 056", isMain: false },
                { name: "АБВ И.Вазов", address: "ул. „Братя Миладинови“ №68", phone: "0887/542 256", isMain: false },
                { name: "АБВ Тракия", address: "бул. ВЛАДИСЛАВ ВАРНЕНЧИК №84", phone: "0893/378 319", isMain: false },
              ].map((store, index) => (
                <Card key={index} className={`${store.isMain ? 'border-[#FFA500] border-2' : ''}`}>
                  <CardContent className="p-6">
                    {store.isMain && (
                      <Badge className="bg-[#FFA500] text-black mb-2">ГЛАВЕН</Badge>
                    )}
                    <h3 className="font-bold text-[#0047AB] mb-2">{store.name}</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#FFA500]" />
                        {store.address}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-[#FFA500]" />
                        {store.phone}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Teaser */}
        <section className="py-16 bg-gradient-to-br from-[#FFA500] to-[#FFD700]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-black">
            <CheckCircle className="h-16 w-16 mx-auto mb-4" />
            <h2 className="font-heading text-3xl font-bold mb-4">Често задавани въпроси</h2>
            <p className="text-xl max-w-2xl mx-auto mb-8">
              Намерете бързи отговори на популярни въпроси за поръчки, доставка и плащане
            </p>
            <Button className="bg-[#0047AB] hover:bg-[#003380] text-white px-8">
              Виж FAQ
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
