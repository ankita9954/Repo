import { Link } from "wouter";
import { ArrowLeft, Mail, MessageCircle, Clock, Shield, CreditCard, Package, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Help() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to shop
      </Link>

      <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Help & Support</h1>
      <p className="text-muted-foreground text-lg mb-12">
        We're here to help you with any questions about your orders or our services.
      </p>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-8 mb-12">
        <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
        <div className="space-y-4">
          <a 
            href="mailto:THEB3344@gmail.com"
            className="flex items-center gap-3 text-lg hover:text-primary transition-colors"
            data-testid="link-help-email"
          >
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Email Support</p>
              <p className="text-primary">THEB3344@gmail.com</p>
            </div>
          </a>
          <a 
            href="https://wa.me/916026002720"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-lg hover:text-green-600 transition-colors"
            data-testid="link-help-whatsapp"
          >
            <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
              <Phone className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium">WhatsApp Support</p>
              <p className="text-green-600">+91 6026002720</p>
            </div>
          </a>
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-foreground">Response Time</p>
              <p>We typically respond within 24 hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <h2 className="text-2xl font-serif font-semibold mb-6">Frequently Asked Questions</h2>
      
      <div className="space-y-6">
        <div className="border rounded-lg p-6">
          <div className="flex items-start gap-4">
            <Package className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-medium text-lg mb-2">How do I receive my gift card?</h3>
              <p className="text-muted-foreground">
                After your cryptocurrency payment is confirmed, you'll receive your gift card code instantly via email. The code will also be displayed on your order confirmation page.
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <div className="flex items-start gap-4">
            <CreditCard className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-medium text-lg mb-2">What cryptocurrencies do you accept?</h3>
              <p className="text-muted-foreground">
                We accept Bitcoin (BTC), Ethereum (ETH), USDT, USDC, Litecoin (LTC), and many other popular cryptocurrencies through our secure Cryptomus payment gateway.
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <div className="flex items-start gap-4">
            <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-medium text-lg mb-2">How long does delivery take?</h3>
              <p className="text-muted-foreground">
                Delivery is instant! Once your crypto payment is confirmed on the blockchain (usually within minutes), your gift card code is delivered immediately to your email.
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <div className="flex items-start gap-4">
            <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-medium text-lg mb-2">Is my payment secure?</h3>
              <p className="text-muted-foreground">
                Absolutely! We use Cryptomus, a trusted cryptocurrency payment gateway, to process all transactions securely. Your payment information is encrypted and protected.
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <div className="flex items-start gap-4">
            <MessageCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-medium text-lg mb-2">What if I have an issue with my order?</h3>
              <p className="text-muted-foreground">
                Contact us at THEB3344@gmail.com with your order ID and we'll resolve your issue as quickly as possible. Please include your transaction details for faster support.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-muted-foreground mb-4">Still have questions?</p>
        <Button asChild size="lg">
          <a href="mailto:THEB3344@gmail.com">
            <Mail className="mr-2 h-5 w-5" />
            Email Us
          </a>
        </Button>
      </div>
    </div>
  );
}
