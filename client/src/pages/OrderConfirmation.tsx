import { useRoute, Link } from "wouter";
import { useOrder } from "@/lib/api";
import { CheckCircle2, Clock, XCircle, Loader2, ArrowLeft, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function OrderConfirmation() {
  const [, params] = useRoute("/order-confirmation/:id");
  const orderId = params?.id || "";
  const { data, isLoading, error } = useOrder(orderId);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-muted-foreground mb-4" />
        <p className="text-muted-foreground">Loading order details...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <XCircle className="h-16 w-16 text-destructive mb-4" />
        <h1 className="text-2xl font-serif font-medium mb-2">Order Not Found</h1>
        <p className="text-muted-foreground mb-6">We couldn't find this order.</p>
        <Link href="/">
          <Button data-testid="button-back-shop">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const { order, items } = data;

  const statusConfig = {
    pending: { icon: Clock, color: "text-yellow-500", bg: "bg-yellow-100", label: "Pending" },
    awaiting_payment: { icon: Clock, color: "text-orange-500", bg: "bg-orange-100", label: "Awaiting Payment" },
    processing: { icon: Loader2, color: "text-blue-500", bg: "bg-blue-100", label: "Processing" },
    paid: { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-100", label: "Paid" },
    cancelled: { icon: XCircle, color: "text-red-500", bg: "bg-red-100", label: "Cancelled" },
  };

  const status = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.pending;
  const StatusIcon = status.icon;

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to shop
      </Link>

      <div className="text-center mb-10">
        <div className={`h-20 w-20 ${status.bg} ${status.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
          <StatusIcon className={`h-10 w-10 ${status.icon === Loader2 ? 'animate-spin' : ''}`} />
        </div>
        <h1 className="text-3xl font-serif font-medium mb-2">
          {order.status === "paid" ? "Order Confirmed!" : "Order Received"}
        </h1>
        <p className="text-muted-foreground">
          {order.status === "paid" 
            ? "Thank you for your purchase. Your digital codes are on the way!" 
            : order.status === "awaiting_payment" || order.status === "processing"
            ? "Your payment is being processed. This page will update automatically."
            : "There was an issue with your order."}
        </p>
      </div>

      <div className="bg-card border rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-medium text-lg">Order Details</h2>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${status.bg} ${status.color}`}>
            {status.label}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
          <div>
            <span className="text-muted-foreground">Order ID</span>
            <p className="font-mono font-medium">{order.id.slice(0, 8)}...</p>
          </div>
          <div>
            <span className="text-muted-foreground">Email</span>
            <p className="font-medium">{order.email}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Name</span>
            <p className="font-medium">{order.firstName} {order.lastName}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Date</span>
            <p className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <Separator className="my-4" />

        <h3 className="font-medium mb-4 flex items-center gap-2">
          <Package className="h-4 w-4" />
          Items
        </h3>
        <div className="space-y-3">
          {items.map((item: any) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.productName} <span className="text-muted-foreground">x{item.quantity}</span>
              </span>
              <span className="font-medium">${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        <div className="flex justify-between font-medium text-lg">
          <span>Total</span>
          <span>${parseFloat(order.totalAmount).toFixed(2)}</span>
        </div>
      </div>

      {order.status === "paid" && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center text-green-700">
          <CheckCircle2 className="h-6 w-6 mx-auto mb-2" />
          <p className="font-medium">Your digital codes have been sent to {order.email}</p>
        </div>
      )}

      <div className="text-center mt-8">
        <Link href="/">
          <Button variant="outline" size="lg" data-testid="button-continue-shopping">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  );
}
