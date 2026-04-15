import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { User, Package, Heart, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-[#0047AB] rounded-full flex items-center justify-center mx-auto mb-3">
                    <User className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="font-semibold text-lg">Иван Петров</h2>
                  <p className="text-sm text-muted-foreground">ivan@example.com</p>
                </div>
                <nav className="space-y-2">
                  <Link href="/account" className="flex items-center gap-3 p-3 rounded-lg bg-[#0047AB] text-white">
                    <User className="h-5 w-5" />
                    Профил
                  </Link>
                  <Link href="/account/orders" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#E8F0FE] text-foreground">
                    <Package className="h-5 w-5" />
                    Моите поръчки
                  </Link>
                  <Link href="/account/wishlist" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#E8F0FE] text-foreground">
                    <Heart className="h-5 w-5" />
                    Любими
                  </Link>
                  <Link href="/account/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#E8F0FE] text-foreground">
                    <Settings className="h-5 w-5" />
                    Настройки
                  </Link>
                  <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 w-full">
                    <LogOut className="h-5 w-5" />
                    Изход
                  </button>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="md:col-span-3">
              <h1 className="font-heading text-3xl font-bold text-[#0047AB] mb-6">Моят профил</h1>

              <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-white">
                  <TabsTrigger value="overview">Общ преглед</TabsTrigger>
                  <TabsTrigger value="orders">Поръчки</TabsTrigger>
                  <TabsTrigger value="addresses">Адреси</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                      <p className="text-3xl font-bold text-[#0047AB]">5</p>
                      <p className="text-sm text-muted-foreground">Завършени поръчки</p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                      <p className="text-3xl font-bold text-[#0047AB]">12</p>
                      <p className="text-sm text-muted-foreground">Любими книги</p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                      <p className="text-3xl font-bold text-[#0047AB]">450 лв</p>
                      <p className="text-sm text-muted-foreground">Общо похарчени</p>
                    </div>
                  </div>

                  {/* Recent Orders */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="font-semibold text-lg mb-4">Последни поръчки</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">#12345</p>
                          <p className="text-sm text-muted-foreground">15.03.2026</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#0047AB]">186.98 лв</p>
                          <Badge className="bg-green-100 text-green-700">Доставена</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">#12344</p>
                          <p className="text-sm text-muted-foreground">10.03.2026</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#0047AB]">89.99 лв</p>
                          <Badge className="bg-blue-100 text-blue-700">В обработка</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="orders">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="font-semibold text-lg mb-4">История на поръчките</h3>
                    <div className="space-y-4">
                      {[1, 2, 3, 4, 5].map((order) => (
                        <div key={order} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">#1234{order}</p>
                            <p className="text-sm text-muted-foreground">{(15 - order) + ".03.2026"}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#0047AB]">{(100 + order * 20).toFixed(2)} лв</p>
                            <Badge className="bg-green-100 text-green-700">Доставена</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="addresses">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-lg">Запазени адреси</h3>
                      <Button className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold">Добави адрес</Button>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg border-[#0047AB]">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold">Дом</p>
                            <p className="text-muted-foreground">Иван Петров</p>
                            <p className="text-muted-foreground">ул. "Сан Стефано" 12</p>
                            <p className="text-muted-foreground">9000 Варна</p>
                            <p className="text-muted-foreground">0888 123 456</p>
                          </div>
                          <Badge>Основен</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
