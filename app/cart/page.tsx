import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const cartItems = [
    { id: 1, title: "JavaScript: The Definitive Guide", author: "David Flanagan", price: 76.49, quantity: 1 },
    { id: 2, title: "CCNA 200-301 Official Cert Guide", author: "Wendell Odom", price: 110.49, quantity: 1 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-heading text-3xl font-bold text-[#0047AB] mb-8">Количка</h1>

          {cartItems.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm flex gap-4">
                    <div className="w-24 h-32 bg-[#E8F0FE] rounded-lg flex items-center justify-center flex-shrink-0">
                      <ShoppingCart className="h-10 w-10 text-[#0047AB]/30" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-[#0047AB]">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.author}</p>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-lg">{(item.price * item.quantity).toFixed(2)} лв</span>
                          <Button variant="ghost" size="icon" className="text-red-500">
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between">
                  <Link href="/catalog">
                    <Button variant="outline">Продължи пазаруването</Button>
                  </Link>
                  <Button variant="ghost" className="text-red-500">Изчисти количката</Button>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-white rounded-xl p-6 shadow-sm h-fit">
                <h2 className="font-heading text-xl font-bold text-[#0047AB] mb-6">Обобщение</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Междинна сума</span>
                    <span>{subtotal.toFixed(2)} лв</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Доставка</span>
                    <span>{shipping === 0 ? "Безплатна" : `${shipping.toFixed(2)} лв`}</span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-green-600 text-xs">✓ Безплатна доставка над 50 лв</p>
                  )}
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Общо</span>
                      <span className="text-[#0047AB]">{total.toFixed(2)} лв</span>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full mt-6 bg-[#0047AB] hover:bg-[#003380]">
                    Към плащане
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <div className="mt-4 text-xs text-muted-foreground text-center">
                  <p>✓ 14 дни право на връщане</p>
                  <p>✓ Сигурно плащане</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Вашата количка е празна</h2>
              <p className="text-muted-foreground mb-6">Разгледайте нашия каталог и добавете продукти</p>
              <Link href="/catalog">
                <Button className="bg-[#0047AB] hover:bg-[#003380]">Разгледай каталога</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
