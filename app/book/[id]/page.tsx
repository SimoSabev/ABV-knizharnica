import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, ShoppingCart, Heart, Star, Truck, Shield, Check } from "lucide-react";
import Link from "next/link";

export default function BookPage({ params }: { params: { id: string } }) {
  const book = {
    id: 1,
    title: "JavaScript: The Definitive Guide",
    author: "David Flanagan",
    price: 89.99,
    salePrice: 76.49,
    isbn: "978-1491952023",
    publisher: "O'Reilly Media",
    year: 2020,
    pages: 708,
    language: "English",
    format: "Paperback",
    description: "JavaScript is the programming language of the web and is used by more software developers today than any other programming language. For nearly 25 years this best seller has been the go-to guide for JavaScript programmers. The seventh edition represents the biggest update yet, with new coverage of class notation, arrow functions, iterators, async functions, template strings, and block scope.",
    inStock: true,
    rating: 4.8,
    reviews: 127,
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-[#0047AB]">Начало</Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-[#0047AB]">Каталог</Link>
            <span>/</span>
            <span className="text-[#0047AB]">{book.title}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="aspect-[3/4] bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] rounded-lg flex items-center justify-center relative">
                <BookOpen className="h-40 w-40 text-[#0047AB]/20" />
                {book.salePrice && (
                  <Badge className="absolute top-4 left-4 bg-[#FFA500] text-black text-lg px-3 py-1">
                    -15%
                  </Badge>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">Програмиране</Badge>
                  <Badge variant="secondary">JavaScript</Badge>
                </div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#0047AB] mb-2">{book.title}</h1>
                <p className="text-lg text-muted-foreground">{book.author}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[#FFA500] text-[#FFA500]" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({book.reviews} отзива)</span>
                </div>
              </div>

              <div className="flex items-baseline gap-4">
                {book.salePrice ? (
                  <>
                    <span className="text-4xl font-bold text-[#0047AB]">{book.salePrice.toFixed(2)} лв</span>
                    <span className="text-xl text-muted-foreground line-through">{book.price.toFixed(2)} лв</span>
                    <Badge className="bg-green-100 text-green-700">Спестявате {(book.price - book.salePrice).toFixed(2)} лв</Badge>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-[#0047AB]">{book.price.toFixed(2)} лв</span>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="h-4 w-4" />
                  В наличност
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="h-4 w-4" />
                  Доставка 1-3 дни
                </span>
              </div>

              <div className="flex gap-4">
                <Button size="lg" className="flex-1 bg-[#0047AB] hover:bg-[#003380]">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Добави в количката
                </Button>
                <Button size="lg" variant="outline">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              <div className="bg-[#E8F0FE] rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">ISBN:</span>
                  <span className="font-medium">{book.isbn}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Издателство:</span>
                  <span className="font-medium">{book.publisher}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Година:</span>
                  <span className="font-medium">{book.year}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Страници:</span>
                  <span className="font-medium">{book.pages}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Език:</span>
                  <span className="font-medium">{book.language}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Формат:</span>
                  <span className="font-medium">{book.format}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="description" className="mt-12">
            <TabsList className="bg-white">
              <TabsTrigger value="description">Описание</TabsTrigger>
              <TabsTrigger value="details">Детайли</TabsTrigger>
              <TabsTrigger value="reviews">Отзиви ({book.reviews})</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="bg-white p-6 rounded-lg mt-4">
              <p className="text-muted-foreground leading-relaxed">{book.description}</p>
            </TabsContent>
            <TabsContent value="details" className="bg-white p-6 rounded-lg mt-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Технически детайли</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>ISBN: {book.isbn}</li>
                    <li>Издателство: {book.publisher}</li>
                    <li>Година: {book.year}</li>
                    <li>Страници: {book.pages}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Допълнителна информация</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>Език: {book.language}</li>
                    <li>Формат: {book.format}</li>
                    <li>Тегло: 1.2 кг</li>
                    <li>Размери: 18 x 23 см</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="bg-white p-6 rounded-lg mt-4">
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#FFA500] text-[#FFA500]" />
                      ))}
                    </div>
                    <span className="font-medium">Иван Петров</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Отлична книга за напреднали в JavaScript!</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
