import { Mail, Shield, Zap, Clock, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">BuyGiftCardWithCrypto</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted destination for digital gift cards and vouchers. Pay securely with cryptocurrency and receive instant delivery.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Why Choose Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                Instant Digital Delivery
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                Secure Crypto Payments
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                24/7 Support Available
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <a 
                href="mailto:THEB3344@gmail.com" 
                className="flex items-center gap-2 hover:text-white transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-4 w-4" />
                THEB3344@gmail.com
              </a>
              <a 
                href="https://wa.me/916026002720"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-400 transition-colors"
                data-testid="link-whatsapp"
              >
                <Phone className="h-4 w-4" />
                +91 6026002720 (WhatsApp)
              </a>
              <p className="text-xs mt-4">
                For support inquiries, order issues, or partnership opportunities.
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} BuyGiftCardWithCrypto. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
