import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ShoppingCart, Star, Percent, Clock, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function PromotionsPage() {
  const promotions = [
    {
      id: 1,
      title: "Ученическа кампания 2026",
      description: "Отстъпки до 25% на всички учебници и помагала за новата учебна година",
      discount: "-25%",
      validUntil: "30.09.2026",
      bgColor: "from-[#FFA500] to-[#FFD700]",
      textColor: "text-black",
      icon: Sparkles,
    },
    {
      id: 2,
      title: "IT Сертификации",
      description: "Подгответе се за Cisco, AWS, Microsoft и CompTIA изпити с 20% отстъпка",
      discount: "-20%",
      validUntil: "31.12.2026",
      bgColor: "from-[#0047AB] to-[#003380]",
      textColor: "text-white",
      icon: Percent,
    },
    {
      id: 3,
      title: "Програмиране за начинаещи",
      description: "Специални цени на всички книги за програмиране - Python, JavaScript, Java",
      discount: "-15%",
      validUntil: "15.06.2026",
      bgColor: "from-[#FFD700] to-[#FFA500]",
      textColor: "text-black",
      icon: BookOpen,
    },
    {
      id: 4,
      title: "Инженерство и AutoCAD",
      description: "Професионална литература за инженери с отстъпка до 30%",
      discount: "-30%",
      validUntil: "30.06.2026",
      bgColor: "from-[#0047AB] to-[#0066CC]",
      textColor: "text-white",
      icon: Star,
    },
  ];

  const discountedBooks = [
    { id: 1, title: "JavaScript: The Definitive Guide", author: "David Flanagan", price: 89.99, salePrice: 67.49, discount: "-25%" },
    { id: 2, title: "CCNA 200-301 Official Cert Guide", author: "Wendell Odom", price: 129.99, salePrice: 103.99, discount: "-20%" },
    { id: 3, title: "Python Crash Course", author: "Eric Matthes", price: 59.99, salePrice: 47.99, discount: "-20%" },
    { id: 4, title: "Clean Code", author: "Robert C. Martin", price: 69.99, salePrice: 52.49, discount: "-25%" },
    { id: 5, title: "AWS Solutions Architect", author: "Ben Piper", price: 99.99, salePrice: 79.99, discount: "-20%" },
    { id: 6, title: "AutoCAD 2024 Fundamentals", author: "Elise Moss", price: 79.99, salePrice: 55.99, discount: "-30%" },
    { id: 7, title: "PMP Study Guide", author: "Kim Heldman", price: 149.99, salePrice: 112.49, discount: "-25%" },
    { id: 8, title: "Математика 12. клас", author: "М. Минчев", price: 24.99, salePrice: 18.74, discount: "-25%" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-[#FFA500] via-[#FFD700] to-[#FFA500] py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Badge className="bg-[#0047AB] text-white mb-4 text-lg px-4 py-1">🔥 ГОРЕЩИ ОФЕРТИ</Badge>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-black mb-4">
              Промоции и отстъпки
            </h1>
            <p className="text-xl text-black/80 max-w-2xl mx-auto">
              Възползвайте се от нашите специални оферти и спестете до 30% от цената
            </p>
          </div>
        </section>

        {/* Active Promotions */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-[#0047AB] mb-8 text-center">
              Активни промоции
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {promotions.map((promo) => (
                <div 
                  key={promo.id}
                  className={`bg-gradient-to-br ${promo.bgColor} rounded-2xl p-8 ${promo.textColor} relative overflow-hidden group hover:shadow-2xl transition-all hover:-translate-y-1`}
                >
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur rounded-full p-3">
                    <promo.icon className="h-8 w-8" />
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                  
                  <div className="relative z-10">
                    <div className="text-5xl font-bold mb-2">{promo.discount}</div>
                    <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                    <p className="opacity-90 mb-4">{promo.description}</p>
                    <div className="flex items-center gap-2 text-sm opacity-75">
                      <Clock className="h-4 w-4" />
                      Валидна до: {promo.validUntil}
                    </div>
                    <Button 
                      className={`mt-6 ${promo.textColor === 'text-white' ? 'bg-white text-[#0047AB]' : 'bg-[#0047AB] text-white'} hover:opacity-90`}
                    >
                      Разгледай
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Discounted Books */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading text-3xl font-bold text-[#0047AB]">Книги на промоция</h2>
              <Link href="/catalog" className="text-[#FFA500] hover:text-[#0047AB] font-medium">
                Виж всички →
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {discountedBooks.map((book) => (
                <div key={book.id} className="bg-[#F8FAFC] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
                  <Link href={`/book/${book.id}`}>
                    <div className="aspect-[3/4] bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="h-16 w-16 text-[#0047AB]/20" />
                      </div>
                      <div className="absolute top-3 left-3 bg-[#FFA500] text-black text-sm font-bold px-3 py-1 rounded-full">
                        {book.discount}
                      </div>
                    </div>
                  </Link>
                  <div className="p-4">
                    <h3 className="font-semibold line-clamp-2 mb-1 group-hover:text-[#0047AB]">{book.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-[#0047AB]">{book.salePrice.toFixed(2)} лв</span>
                      <span className="text-sm text-muted-foreground line-through">{book.price.toFixed(2)} лв</span>
                    </div>
                    <Button size="sm" className="w-full mt-3 bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Добави
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 bg-gradient-to-br from-[#0047AB] to-[#003380]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="font-heading text-3xl font-bold mb-4">Не пропускайте новите оферти!</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Абонирайте се за нашия бюлетин и бъдете първи, които ще научат за новите промоции и отстъпки
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Вашият email" 
                className="flex-1 px-4 py-3 rounded-lg text-black"
              />
              <Button className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold px-8">
                Абонирай се
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
