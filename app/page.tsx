"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, BookOpen, Star, ArrowRight, Phone, MapPin, Truck, Check } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

export default function HomePage() {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<number | null>(null);

  const handleAddToCart = (book: typeof featuredBooks[0]) => {
    addItem({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.salePrice || book.price,
    });
    setAddedId(book.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section - ABV Style with Enhanced Yellow Accents */}
        <section className="relative bg-gradient-to-br from-[#0047AB] via-[#003380] to-[#002860] py-16 lg:py-24 overflow-hidden">
          {/* Yellow accent decorative elements */}
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#FFD700] rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#FFA500] rounded-full opacity-10 blur-3xl" />
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-white space-y-6">
                <Badge className="bg-[#FFA500] text-black hover:bg-[#FF8C00] font-semibold">
                  НОВО: Онлайн магазин 2026
                </Badge>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Техническа литература за всеки
                </h1>
                <p className="text-lg md:text-xl text-white/80 max-w-lg">
                  От 1975 г. предоставяме качествени учебници, технически ръководства и специализирана литература. 
                  Сега и с модерен онлайн магазин!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/catalog">
                    <Button size="lg" className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold px-8">
                      Разгледай каталога
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button size="lg" variant="outline" className="border-white text-white bg-primary transition-all ">
                      Научи повече
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center gap-8 pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#FFA500]">50+</div>
                    <div className="text-sm text-white/70">години опит</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#FFA500]">4</div>
                    <div className="text-sm text-white/70">магазина</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#FFA500]">10 000+</div>
                    <div className="text-sm text-white/70">книги</div>
                  </div>
                </div>
              </div>
              
              {/* Hero Image - Books */}
              <div className="hidden lg:block relative">
                <div className="relative z-10 bg-white p-4 rounded-2xl shadow-2xl">
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#E8F0FE] to-[#B8D4F0] rounded-xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="h-40 w-40 text-[#0047AB]/20" />
                    </div>
                    <div className="absolute top-4 right-4 bg-[#FFA500] text-black px-3 py-1 rounded-full text-sm font-bold">
                      -15%
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-3 rounded-lg">
                      <p className="font-semibold text-[#0047AB]">JavaScript: The Definitive Guide</p>
                      <p className="text-sm text-gray-600">David Flanagan</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-lg font-bold text-[#0047AB]">76.49 лв</span>
                        <span className="text-sm text-gray-400 line-through">89.99 лв</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FFA500] rounded-full opacity-20" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white rounded-full opacity-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Promotional Banner */}
        <Link href="/promotions">
          <section className="bg-[#FFA500] py-3 cursor-pointer hover:bg-[#FF8C00] transition-colors">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-black font-semibold">
                🎉 Ученическа кампания 2026! Отстъпки до 25% на всички учебници и помагала!
                <span className="ml-2 underline">Виж повече →</span>
              </p>
            </div>
          </section>
        </Link>

        {/* Categories Section */}
        <section className="py-16 bg-gradient-to-b from-[#F8FAFC] via-[#FFFBEB] to-[#F8FAFC]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="bg-[#FFD700] text-black mb-4">📚 КАТЕГОРИИ</Badge>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#0047AB] mb-4">
                Разгледайте по категории
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Изберете от нашите специализирани категории и намерете точно това, което търсите
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/catalog?category=${category.slug}`}
                  className="group bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all border-2 border-transparent hover:border-[#FFD700] relative overflow-hidden"
                >
                  {/* Yellow accent on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/0 to-[#FFA500]/0 group-hover:from-[#FFD700]/10 group-hover:to-[#FFA500]/10 transition-all" />
                  <div className="w-14 h-14 mx-auto mb-4 bg-[#E8F0FE] group-hover:bg-[#FFD700] rounded-full flex items-center justify-center transition-colors relative z-10">
                    <category.icon className="h-7 w-7 text-[#0047AB] group-hover:text-black" />
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-[#0047AB] transition-colors relative z-10">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 relative z-10">{category.count} книги</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Books */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <Badge className="bg-[#FFD700] text-black mb-2">⭐ ПРЕПОРЪЧАНИ</Badge>
                <h2 className="font-heading text-3xl font-bold text-[#0047AB]">Препоръчани книги</h2>
                <p className="text-muted-foreground mt-1">Най-продаваните заглавия този месец</p>
              </div>
              <Link href="/catalog" className="text-[#0047AB] hover:text-[#FFA500] transition-colors font-medium flex items-center gap-1">
                Виж всички
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredBooks.map((book) => (
                <div key={book.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                  <Link href={`/book/${book.id}`}>
                    <div className="aspect-[3/4] bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="h-20 w-20 text-[#0047AB]/20" />
                      </div>
                      {book.salePrice && (
                        <div className="absolute top-3 left-3 bg-[#FFA500] text-black text-xs font-bold px-2 py-1 rounded">
                          -{Math.round((1 - book.salePrice / book.price) * 100)}%
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          size="sm" 
                          className="w-full bg-white text-[#0047AB] hover:bg-[#E8F0FE]"
                          onClick={(e) => {
                            e.preventDefault();
                            handleAddToCart(book);
                          }}
                        >
                          {addedId === book.id ? (
                            <><Check className="h-4 w-4 mr-2" /> Добавено</>
                          ) : (
                            <><ShoppingCart className="h-4 w-4 mr-2" /> Добави</>
                          )}
                        </Button>
                      </div>
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link href={`/book/${book.id}`}>
                      <h3 className="font-semibold line-clamp-2 mb-1 group-hover:text-[#0047AB] transition-colors">{book.title}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-[#FFA500] text-[#FFA500]" />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">(4.8)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        {book.salePrice ? (
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-[#0047AB]">{book.salePrice.toFixed(2)} лв</span>
                            <span className="text-sm text-muted-foreground line-through">{book.price.toFixed(2)} лв</span>
                          </div>
                        ) : (
                          <span className="text-lg font-bold text-[#0047AB]">{book.price.toFixed(2)} лв</span>
                        )}
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      className="w-full mt-3 bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold"
                      onClick={() => handleAddToCart(book)}
                    >
                      {addedId === book.id ? (
                        <><Check className="h-4 w-4 mr-2" /> Добавено</>
                      ) : (
                        <><ShoppingCart className="h-4 w-4 mr-2" /> Добави</>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Promotions Section */}
        <section className="py-16 bg-gradient-to-br from-[#0047AB] to-[#003380]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Promo 1 */}
              <Link href="/promotions">
                <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white relative overflow-hidden hover:bg-white/20 transition-colors cursor-pointer h-full">
                  <div className="relative z-10">
                    <Badge className="bg-[#FFA500] text-black mb-4">ПРОМОЦИЯ</Badge>
                    <h3 className="font-heading text-2xl font-bold mb-2">Ученическа кампания 2026</h3>
                    <p className="text-white/80 mb-4">Отстъпки до 25% на всички учебници и помагала за новата учебна година</p>
                    <Button className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold">
                      Разгледай
                    </Button>
                  </div>
                  <BookOpen className="absolute -bottom-4 -right-4 h-32 w-32 text-white/10" />
                </div>
              </Link>
              
              {/* Promo 2 */}
              <Link href="/catalog?category=certifications">
                <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white relative overflow-hidden hover:bg-white/20 transition-colors cursor-pointer h-full">
                  <div className="relative z-10">
                    <Badge className="bg-[#FFA500] text-black mb-4">ТОП ОФЕРТА</Badge>
                    <h3 className="font-heading text-2xl font-bold mb-2">IT Сертификации</h3>
                    <p className="text-white/80 mb-4">Подгответе се за Cisco, AWS, Microsoft и CompTIA изпити с нашите специализирани книги</p>
                    <Button className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold">
                      Виж книгите
                    </Button>
                  </div>
                  <BookOpen className="absolute -bottom-4 -right-4 h-32 w-32 text-white/10" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-gradient-to-b from-[#F8FAFC] to-[#FFFBEB]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="bg-[#FFD700] text-black mb-4">⭐ ПРЕДИМСТВА</Badge>
              <h2 className="font-heading text-3xl font-bold text-[#0047AB]">Защо да изберете АБВ?</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center space-y-4 group">
                  <div className={`w-16 h-16 mx-auto ${index % 2 === 0 ? 'bg-[#0047AB]' : 'bg-[#FFD700]'} rounded-full flex items-center justify-center ${index % 2 === 0 ? 'text-white' : 'text-black'} group-hover:scale-110 transition-transform shadow-lg`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-[#0047AB]">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-[#E8F0FE] via-[#FFFBEB] to-[#E8F0FE] rounded-2xl p-8 md:p-12 text-center border-2 border-[#FFD700]/30 relative overflow-hidden">
              {/* Decorative yellow elements */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#FFD700]/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#FFA500]/20 rounded-full translate-x-1/4 translate-y-1/4" />
              
              <div className="relative z-10">
                <Badge className="bg-[#FFD700] text-black mb-4">📧 БЮЛЕТИН</Badge>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#0047AB] mb-4">
                  Абонирайте се за новини и оферти
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Получавайте първи информация за нови заглавия, промоции и специални отстъпки до 30%
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Input 
                    type="email" 
                    placeholder="Вашият email адрес" 
                    className="flex-1 border-[#FFD700] focus:border-[#FFA500] focus:ring-[#FFD700]"
                  />
                  <Button className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold">
                    Абонирай се
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const categories = [
  { name: "Програмиране", slug: "programming", count: "1,250+", icon: BookOpen },
  { name: "ИТ Сертификации", slug: "certifications", count: "480+", icon: BookOpen },
  { name: "Учебници", slug: "textbooks", count: "2,100+", icon: BookOpen },
  { name: "Инженерство", slug: "engineering", count: "890+", icon: BookOpen },
  { name: "Електроника", slug: "electronics", count: "420+", icon: BookOpen },
  { name: "Бизнес", slug: "business", count: "650+", icon: BookOpen },
];

const featuredBooks = [
  { id: 1, title: "JavaScript: The Definitive Guide", author: "David Flanagan", price: 89.99, salePrice: 76.49 },
  { id: 2, title: "Clean Code", author: "Robert C. Martin", price: 69.99, salePrice: null },
  { id: 3, title: "CCNA 200-301 Official Cert Guide", author: "Wendell Odom", price: 129.99, salePrice: 110.49 },
  { id: 4, title: "Математика за 12. клас", author: "М. Минчев", price: 24.99, salePrice: null },
  { id: 5, title: "AWS Solutions Architect", author: "Ben Piper", price: 99.99, salePrice: 84.99 },
  { id: 6, title: "Python Crash Course", author: "Eric Matthes", price: 59.99, salePrice: null },
  { id: 7, title: "PMP Study Guide", author: "Kim Heldman", price: 149.99, salePrice: 127.49 },
  { id: 8, title: "AutoCAD 2024 Fundamentals", author: "Elise Moss", price: 79.99, salePrice: null },
];

const features = [
  { 
    title: "Богат избор", 
    description: "Над 10,000 заглавия техническа литература, учебници и специализирани издания",
    icon: BookOpen
  },
  { 
    title: "4 магазина", 
    description: "Посетете ни във Варна или поръчайте онлайн с бърза доставка до цялата страна",
    icon: MapPin
  },
  { 
    title: "Бърза доставка", 
    description: "1-3 работни дни за цяла България. Безплатна доставка над 50 лв",
    icon: Truck
  },
  { 
    title: "Експертна подкрепа", 
    description: "Екипът ни е на разположение да ви помогне с избора на правилната книга",
    icon: Phone
  },
];
