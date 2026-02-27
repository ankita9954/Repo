import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, insertOrderItemSchema } from "@shared/schema";
import { z } from "zod";
import { createHeleketInvoice, verifyHeleketWebhook } from "./heleket";

const createOrderRequestSchema = z.object({
  order: insertOrderSchema,
  items: z.array(insertOrderItemSchema),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Create order
  app.post("/api/orders", async (req, res) => {
    try {
      const validatedData = createOrderRequestSchema.parse(req.body);
      
      // Create order in database
      const order = await storage.createOrder(validatedData.order);
      
      const orderItemsWithOrderId = validatedData.items.map(item => ({
        ...item,
        orderId: order.id,
      }));
      
      const createdItems = await Promise.all(
        orderItemsWithOrderId.map(item => storage.createOrderItem(item))
      );

      const baseUrl = req.headers.origin || `https://${req.headers.host}`;
      let paymentUrl = "";

      // Create Heleket payment if credentials are configured
      if (process.env.HELEKET_MERCHANT_ID && process.env.HELEKET_API_KEY) {
        try {
          const heleketInvoice = await createHeleketInvoice({
            amount: order.totalAmount,
            currency: "INR",
            orderId: order.id,
            callbackUrl: `${baseUrl}/api/webhooks/heleket`,
            returnUrl: `${baseUrl}/order-confirmation/${order.id}`,
          });
          paymentUrl = heleketInvoice.url;
          await storage.updateOrderStatus(order.id, "awaiting_payment");
        } catch (error) {
          console.error("Heleket payment error:", error);
          await storage.updateOrderStatus(order.id, "pending");
        }
      } else {
        await storage.updateOrderStatus(order.id, "pending");
      }
      
      res.status(201).json({
        order,
        items: createdItems,
        paymentUrl,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid request data", details: error.errors });
      } else {
        console.error("Error creating order:", error);
        res.status(500).json({ error: "Failed to create order" });
      }
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const orderId = req.params.id;
      const order = await storage.getOrder(orderId);
      
      if (!order) {
        res.status(404).json({ error: "Order not found" });
        return;
      }
      
      const items = await storage.getOrderItems(orderId);
      
      res.json({
        order,
        items,
      });
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  // Heleket webhook handler
  app.post("/api/webhooks/heleket", async (req, res) => {
    try {
      const signature = req.headers.sign as string;
      
      if (!signature || !verifyHeleketWebhook(req.body, signature)) {
        console.error("Invalid Heleket webhook signature");
        res.status(401).json({ error: "Invalid signature" });
        return;
      }

      const { order_id, payment_status } = req.body;
      
      console.log(`Heleket webhook: Order ${order_id}, Status: ${payment_status}`);

      let orderStatus = "pending";
      if (payment_status === "paid" || payment_status === "paid_over") {
        orderStatus = "paid";
      } else if (payment_status === "cancel" || payment_status === "fail" || payment_status === "expired") {
        orderStatus = "cancelled";
      } else if (payment_status === "waiting" || payment_status === "process") {
        orderStatus = "processing";
      }

      await storage.updateOrderStatus(order_id, orderStatus);
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error processing Heleket webhook:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  });

  // Verify admin password
  app.post("/api/admin/verify", (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;
    
    if (!adminPassword) {
      res.status(500).json({ error: "Admin password not configured" });
      return;
    }
    
    if (password === adminPassword) {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  // Get all orders (admin)
  app.get("/api/admin/orders", async (req, res) => {
    try {
      const allOrders = await storage.getAllOrders();
      
      const ordersWithItems = await Promise.all(
        allOrders.map(async (order) => {
          const items = await storage.getOrderItems(order.id);
          return { order, items };
        })
      );
      
      res.json({ orders: ordersWithItems });
    } catch (error) {
      console.error("Error fetching all orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Update order status (admin)
  app.patch("/api/admin/orders/:id/status", async (req, res) => {
    try {
      const orderId = req.params.id;
      const { status } = req.body;
      
      if (!status || !["pending", "processing", "paid", "completed", "cancelled"].includes(status)) {
        res.status(400).json({ error: "Invalid status" });
        return;
      }
      
      const updatedOrder = await storage.updateOrderStatus(orderId, status);
      
      if (!updatedOrder) {
        res.status(404).json({ error: "Order not found" });
        return;
      }
      
      res.json({ order: updatedOrder });
    } catch (error) {
      console.error("Error updating order status:", error);
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  // Delete order (admin)
  app.delete("/api/admin/orders/:id", async (req, res) => {
    try {
      const orderId = req.params.id;
      const deleted = await storage.deleteOrder(orderId);
      
      if (!deleted) {
        res.status(404).json({ error: "Order not found" });
        return;
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting order:", error);
      res.status(500).json({ error: "Failed to delete order" });
    }
  });

  return httpServer;
}
