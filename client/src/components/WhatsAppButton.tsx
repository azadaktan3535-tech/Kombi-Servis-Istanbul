import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/905323904547?text=Merhaba%2C%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      target="_blank"
      rel="noopener noreferrer"
      data-testid="button-whatsapp-float"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-green-500 text-white rounded-full shadow-2xl px-5 py-3.5 font-semibold text-sm transition-all duration-200 hover:bg-green-600 hover:shadow-green-200 hover:shadow-2xl group"
      aria-label="WhatsApp ile iletişime geçin"
    >
      <MessageCircle className="w-5 h-5 flex-shrink-0" />
      <span className="hidden sm:inline">WhatsApp ile Yazın</span>
    </a>
  );
}
