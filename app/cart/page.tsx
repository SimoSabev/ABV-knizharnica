"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();

  const shipping = totalPrice > 50 ? 0 : 5.99;
  const total = totalPrice + shipping;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-heading text-3xl font-bold text-[#0047AB] mb-8">Количка</h1>

          {items.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm flex gap-4">
                    <div className="w-24 h-32 bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] rounded-lg flex items-center justify-center flex-shrink-0">
                      <ShoppingCart className="h-10 w-10 text-[#0047AB]/30" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-[#0047AB]">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.author}</p>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-red-50"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-green-50"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-lg text-[#0047AB]">{(item.price * item.quantity).toFixed(2)} лв</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-red-500 hover:bg-red-50"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between">
                  <Link href="/catalog">
                    <Button variant="outline" className="border-[#0047AB] text-[#0047AB]">Продължи пазаруването</Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    className="text-red-500 hover:bg-red-50"
                    onClick={clearCart}
                  >
                    Изчисти количката
                  </Button>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-white rounded-xl p-6 shadow-sm h-fit border-2 border-[#FFD700]/30">
                <h2 className="font-heading text-xl font-bold text-[#0047AB] mb-6">Обобщение</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Междинна сума</span>
                    <span className="font-medium">{totalPrice.toFixed(2)} лв</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Доставка</span>
                    <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                      {shipping === 0 ? "Безплатна" : `${shipping.toFixed(2)} лв`}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-green-600 text-xs flex items-center gap-1">
                      <span className="text-[#FFD700]">★</span> Безплатна доставка над 50 лв
                    </p>
                  )}
                  <div className="border-t-2 border-[#FFD700] pt-3 mt-3">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Общо</span>
                      <span className="text-[#0047AB]">{total.toFixed(2)} лв</span>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full mt-6 bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold h-12">
                    Към плащане
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <div className="mt-4 text-xs text-muted-foreground text-center space-y-1">
                  <p className="flex items-center justify-center gap-1">
                    <span className="text-[#FFD700]">★</span> 14 дни право на връщане
                  </p>
                  <p className="flex items-center justify-center gap-1">
                    <span className="text-[#FFD700]">★</span> Сигурно плащане
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="h-12 w-12 text-[#0047AB]" />
              </div>
              <h2 className="text-2xl font-heading font-bold text-[#0047AB] mb-2">Вашата количка е празна</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Разгледайте нашия богат каталог и добавете любимите си книги
              </p>
              <Link href="/catalog">
                <Button className="bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold px-8">
                  Разгледай каталога
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
