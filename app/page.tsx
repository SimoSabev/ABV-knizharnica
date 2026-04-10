import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, User, Menu, BookOpen, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                0888 146 896
              </span>
              <span className="hidden sm:inline">|</span>
              <span className="hidden sm:inline">Безплатна доставка над 50 лв</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/stores" className="hover:text-primary transition-colors">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  4 магазина във Варна
                </span>
              </Link>
            </div>
          </div>
          
          {/* Main Header */}
          <div className="flex items-center justify-between py-4 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading text-xl font-bold text-primary">АБВ</h1>
                <p className="text-xs text-muted-foreground -mt-1">Техническа книжарница</p>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Търсене по заглавие, автор, ISBN..."
                  className="pl-10 w-full"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 py-3 text-sm font-medium overflow-x-auto">
            <Link href="/catalog" className="text-primary hover:text-accent transition-colors whitespace-nowrap">
              Всички книги
            </Link>
            <Link href="/catalog?category=programming" className="text-foreground hover:text-primary transition-colors whitespace-nowrap">
              Програмиране
            </Link>
            <Link href="/catalog?category=certifications" className="text-foreground hover:text-primary transition-colors whitespace-nowrap">
              Сертификации
            </Link>
            <Link href="/catalog?category=textbooks" className="text-foreground hover:text-primary transition-colors whitespace-nowrap">
              Учебници
            </Link>
            <Link href="/catalog?category=engineering" className="text-foreground hover:text-primary transition-colors whitespace-nowrap">
              Инженерство
            </Link>
            <Link href="/catalog?category=business" className="text-foreground hover:text-primary transition-colors whitespace-nowrap">
              Бизнес
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0047AB] via-[#003380] to-[#0047AB] py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-book-pattern opacity-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <span className="bg-[#FFA500] text-black text-xs px-2 py-0.5 rounded-full font-semibold">Ново</span>
                <span>Онлайн магазин с CRM система</span>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Техническа литература за всеки
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-lg">
                От 1975 г. предоставяме качествени учебници, технически ръководства и специализирана литература. 
                Сега и с онлайн поръчка!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold">
                  Разгледай каталога
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Научи повече
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-6 text-sm text-white/70">
                <div>
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div>години опит</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">4</div>
                  <div>магазина</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">10 000+</div>
                  <div>книги</div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10 bg-white p-4 rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="aspect-[3/4] bg-secondary rounded-lg flex items-center justify-center">
                  <BookOpen className="h-32 w-32 text-primary/30" />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              </div>
              <div className="absolute top-10 -left-10 bg-[#FFA500] text-black p-4 rounded-xl shadow-lg -rotate-6 z-20">
                <div className="text-2xl font-bold">-15%</div>
                <div className="text-sm">отстъпка</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-[#E8F0FE]/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-center mb-12 text-[#0047AB]">Категории</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/catalog?category=${category.slug}`}
                className="group bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all border border-transparent hover:border-[#0047AB]/30 hover:-translate-y-1"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-[#0047AB]/10 rounded-full flex items-center justify-center group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
                  <category.icon className="h-6 w-6 text-[#0047AB] group-hover:text-white" />
                </div>
                <h3 className="font-medium text-foreground">{category.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{category.count} книги</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-3xl font-bold text-[#0047AB]">Препоръчани</h2>
            <Link href="/catalog" className="text-[#0047AB] hover:text-[#FFA500] transition-colors font-medium">
              Виж всички →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <div key={book.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border">
                <div className="aspect-[3/4] bg-secondary relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-primary/20" />
                  </div>
                  {book.salePrice && (
                    <div className="absolute top-2 left-2 bg-[#FFA500] text-black text-xs px-2 py-1 rounded font-semibold">
                      -{Math.round((1 - book.salePrice / book.price) * 100)}%
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      {book.salePrice ? (
                        <>
                          <span className="text-lg font-bold text-[#0047AB]">{book.salePrice.toFixed(2)} лв</span>
                          <span className="text-sm text-muted-foreground line-through ml-2">{book.price.toFixed(2)} лв</span>
                        </>
                      ) : (
                        <span className="text-lg font-bold text-[#0047AB]">{book.price.toFixed(2)} лв</span>
                      )}
                    </div>
                    <Button size="sm" variant="outline">
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-br from-[#0047AB] via-[#003380] to-[#0047AB] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-[#FFA500] rounded-full flex items-center justify-center text-black">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-xl font-semibold">Богат избор</h3>
              <p className="text-white/80">Над 10 000 заглавия техническа литература, учебници и специализирани издания</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-[#FFA500] rounded-full flex items-center justify-center text-black">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-xl font-semibold">4 магазина</h3>
              <p className="text-white/80">Посетете ни във Варна или поръчайте онлайн с бърза доставка</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-[#FFA500] rounded-full flex items-center justify-center text-black">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-xl font-semibold">Подкрепа</h3>
              <p className="text-white/80">Екипът ни е на разположение да ви помогне с избора на правилната книга</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#0047AB] text-white p-1.5 rounded">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="font-heading font-bold text-lg text-[#0047AB]">АБВ</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Техническа книжарница от 1975 г. Специализирана литература, учебници и професионални издания.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Категории</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/catalog" className="hover:text-[#0047AB] transition-colors">Програмиране</Link></li>
                <li><Link href="/catalog" className="hover:text-[#0047AB] transition-colors">ИТ Сертификации</Link></li>
                <li><Link href="/catalog" className="hover:text-[#0047AB] transition-colors">Учебници</Link></li>
                <li><Link href="/catalog" className="hover:text-[#0047AB] transition-colors">Инженерство</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Информация</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-[#0047AB] transition-colors">За нас</Link></li>
                <li><Link href="/stores" className="hover:text-[#0047AB] transition-colors">Магазини</Link></li>
                <li><Link href="/contact" className="hover:text-[#0047AB] transition-colors">Контакти</Link></li>
                <li><Link href="/delivery" className="hover:text-[#0047AB] transition-colors">Доставка</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Контакти</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>ул. "Сан Стефано" №12, Варна</li>
                <li>0888 146 896</li>
                <li>info@abv-books.bg</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 АБВ Техническа книжарница. Всички права запазени.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const categories = [
  { name: "Програмиране", slug: "programming", count: 1250, icon: BookOpen },
  { name: "Сертификации", slug: "certifications", count: 480, icon: BookOpen },
  { name: "Учебници", slug: "textbooks", count: 2100, icon: BookOpen },
  { name: "Инженерство", slug: "engineering", count: 890, icon: BookOpen },
  { name: "Бизнес", slug: "business", count: 650, icon: BookOpen },
  { name: "Електроника", slug: "electronics", count: 420, icon: BookOpen },
];

const featuredBooks = [
  { id: 1, title: "JavaScript: The Definitive Guide", author: "David Flanagan", price: 89.99, salePrice: 76.49, category: "programming" },
  { id: 2, title: "Clean Code: A Handbook of Agile Software Craftsmanship", author: "Robert C. Martin", price: 69.99, salePrice: null, category: "programming" },
  { id: 3, title: "CCNA 200-301 Official Cert Guide", author: "Wendell Odom", price: 129.99, salePrice: 110.49, category: "certifications" },
  { id: 4, title: "Математика за 12. клас - Задължителна подготовка", author: "М. Минчев", price: 24.99, salePrice: null, category: "textbooks" },
  { id: 5, title: "AWS Certified Solutions Architect Study Guide", author: "Ben Piper", price: 99.99, salePrice: 84.99, category: "certifications" },
  { id: 6, title: "Python Crash Course", author: "Eric Matthes", price: 59.99, salePrice: null, category: "programming" },
  { id: 7, title: "Project Management Professional (PMP) Study Guide", author: "Kim Heldman", price: 149.99, salePrice: 127.49, category: "business" },
  { id: 8, title: "AutoCAD 2024 Fundamentals", author: "Elise Moss", price: 79.99, salePrice: null, category: "engineering" },
];
