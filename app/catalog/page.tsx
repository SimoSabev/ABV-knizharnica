import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { BookOpen, ShoppingCart, Star, Filter, Grid3X3, List, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function CatalogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-[#0047AB]">Начало</Link>
            <span>/</span>
            <span className="text-[#0047AB]">Каталог</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <Filter className="h-5 w-5 text-[#0047AB]" />
                  <h2 className="font-semibold text-lg">Филтри</h2>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Категории</h3>
                  <div className="space-y-2">
                    {filters.categories.map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox />
                        <span className="text-sm">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Цена</h3>
                  <Slider defaultValue={[150]} max={200} step={1} className="mb-4" />
                  <div className="flex items-center gap-2">
                    <Input type="number" placeholder="От" className="w-20" />
                    <span>-</span>
                    <Input type="number" placeholder="До" className="w-20" />
                  </div>
                </div>

                {/* Language */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Език</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox />
                      <span className="text-sm">Български</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox />
                      <span className="text-sm">Английски</span>
                    </label>
                  </div>
                </div>

                <Button className="w-full bg-[#0047AB] hover:bg-[#003380]">
                  Приложи филтри
                </Button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Header */}
              <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h1 className="text-2xl font-bold text-[#0047AB]">Всички книги</h1>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">128 книги</span>
                  <div className="flex items-center gap-2">
                    <select className="border rounded-md px-3 py-1.5 text-sm">
                      <option>Сортиране по подразбиране</option>
                      <option>Цена: ниска към висока</option>
                      <option>Цена: висока към ниска</option>
                      <option>Най-нови</option>
                    </select>
                    <Button variant="outline" size="icon">
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {books.map((book) => (
                  <div key={book.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                    <Link href={`/book/${book.id}`}>
                      <div className="aspect-[3/4] bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <BookOpen className="h-20 w-20 text-[#0047AB]/20" />
                        </div>
                        {book.salePrice && (
                          <Badge className="absolute top-3 left-3 bg-[#FFA500] text-black">
                            -{Math.round((1 - book.salePrice / book.price) * 100)}%
                          </Badge>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link href={`/book/${book.id}`}>
                        <h3 className="font-semibold line-clamp-2 mb-1 hover:text-[#0047AB]">{book.title}</h3>
                      </Link>
                      <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-[#FFA500] text-[#FFA500]" />
                        ))}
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
                        <Button size="sm" className="bg-[#0047AB] hover:bg-[#003380]">
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 mt-8">
                <Button variant="outline" disabled>Предишна</Button>
                <Button className="bg-[#0047AB]">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <Button variant="outline">Следваща</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const filters = {
  categories: [
    "Програмиране",
    "ИТ Сертификации",
    "Учебници",
    "Инженерство",
    "Електроника",
    "Бизнес",
  ],
};

const books = [
  { id: 1, title: "JavaScript: The Definitive Guide", author: "David Flanagan", price: 89.99, salePrice: 76.49 },
  { id: 2, title: "Clean Code", author: "Robert C. Martin", price: 69.99, salePrice: null },
  { id: 3, title: "CCNA 200-301 Official Cert Guide", author: "Wendell Odom", price: 129.99, salePrice: 110.49 },
  { id: 4, title: "Python Crash Course", author: "Eric Matthes", price: 59.99, salePrice: null },
  { id: 5, title: "AWS Solutions Architect", author: "Ben Piper", price: 99.99, salePrice: 84.99 },
  { id: 6, title: "Mathematics 12th Grade", author: "M. Minchev", price: 24.99, salePrice: null },
];
