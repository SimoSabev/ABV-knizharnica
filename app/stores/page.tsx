import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Mail, Navigation, Store, Star } from "lucide-react";
import Link from "next/link";

export default function StoresPage() {
  const stores = [
    {
      id: 1,
      name: "Техническа книжарница АБВ",
      address: "ул. \"Сан Стефано\" №12",
      city: "Варна",
      phone: "0888 146 896",
      email: "tehnicheska_vn@abv.bg",
      hours: "Пон-Пет: 9:00-19:00, Съб: 10:00-16:00",
      isMain: true,
      mapUrl: "https://maps.google.com",
    },
    {
      id: 2,
      name: "АБВ книжарница Мичурин",
      address: "бул. „Съборни“ №40",
      city: "Варна",
      phone: "0882/546 056",
      email: "michurin_vn@abv.bg",
      hours: "Пон-Пет: 9:00-19:00, Съб: 10:00-16:00",
      isMain: false,
      mapUrl: "https://maps.google.com",
    },
    {
      id: 3,
      name: "АБВ книжарница И.Вазов",
      address: "ул. „Братя Миладинови“ №68",
      city: "Варна",
      phone: "0887/542 256",
      email: "iv.vazov_vn@abv.bg",
      hours: "Пон-Пет: 9:00-19:00, Съб: 10:00-16:00",
      isMain: false,
      mapUrl: "https://maps.google.com",
    },
    {
      id: 4,
      name: "АБВ книжарница Тракия",
      address: "бул. ВЛАДИСЛАВ ВАРНЕНЧИК №84",
      city: "Варна",
      phone: "0893/378 319",
      email: "trakiya_vn@abv.bg",
      hours: "Пон-Пет: 9:00-19:00, Съб: 10:00-16:00",
      isMain: false,
      mapUrl: "https://maps.google.com",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0047AB] via-[#003380] to-[#0047AB] py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <Badge className="bg-[#FFA500] text-black mb-4">4 МАГАЗИНА ВЪВ ВАРНА</Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Нашите книжарници
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Посетете ни във Варна и разгледайте богатия ни асортимент на място
            </p>
          </div>
        </section>

        {/* Stores Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {stores.map((store) => (
                <Card key={store.id} className={`overflow-hidden hover:shadow-xl transition-all ${store.isMain ? 'border-[#FFA500] border-2' : ''}`}>
                  {store.isMain && (
                    <div className="bg-[#FFA500] text-black text-center py-2 font-semibold text-sm">
                      ⭐ ГЛАВЕН МАГАЗИН
                    </div>
                  )}
                  <CardHeader className="bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7]">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#0047AB] rounded-full flex items-center justify-center text-white">
                        <Store className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-[#0047AB]">{store.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{store.city}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-[#FFA500] mt-0.5" />
                      <div>
                        <p className="font-medium">{store.address}</p>
                        <p className="text-sm text-muted-foreground">{store.city}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-[#FFA500]" />
                      <p className="font-medium">{store.phone}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#FFA500]" />
                      <p className="text-sm">{store.email}</p>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-[#FFA500] mt-0.5" />
                      <p className="text-sm">{store.hours}</p>
                    </div>

                    <div className="pt-4 flex gap-3">
                      <Button className="flex-1 bg-[#0047AB] hover:bg-[#003380]">
                        <Navigation className="h-4 w-4 mr-2" />
                        Навигация
                      </Button>
                      <Button variant="outline" className="flex-1 border-[#FFA500] text-[#FFA500] hover:bg-[#FFA500] hover:text-black">
                        <Phone className="h-4 w-4 mr-2" />
                        Обади се
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-[#0047AB] mb-8 text-center">
              Намерете ни на картата
            </h2>
            <div className="bg-[#E8F0FE] rounded-2xl h-[400px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230047AB' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
              <div className="text-center">
                <MapPin className="h-16 w-16 text-[#0047AB] mx-auto mb-4" />
                <p className="text-xl font-semibold text-[#0047AB]">4 магазина във Варна</p>
                <p className="text-muted-foreground">Картата ще бъде интегрирана тук</p>
              </div>
            </div>
          </div>
        </section>

        {/* Working Hours Summary */}
        <section className="py-16 bg-gradient-to-br from-[#FFA500] to-[#FFD700]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-black">
              <h2 className="font-heading text-3xl font-bold mb-8">Работно време</h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                <div className="bg-white/90 backdrop-blur rounded-xl p-6">
                  <h3 className="font-bold text-xl text-[#0047AB] mb-2">Понеделник - Петък</h3>
                  <p className="text-2xl font-bold">9:00 - 19:00</p>
                </div>
                <div className="bg-white/90 backdrop-blur rounded-xl p-6">
                  <h3 className="font-bold text-xl text-[#0047AB] mb-2">Събота</h3>
                  <p className="text-2xl font-bold">10:00 - 16:00</p>
                </div>
              </div>
              <p className="mt-6 text-black/70">Неделя: Почивен ден</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
