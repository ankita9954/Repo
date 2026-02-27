import { useMutation, useQuery } from "@tanstack/react-query";

interface OrderData {
  order: {
    email: string;
    phone?: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    zipCode: string;
    totalAmount: string;
  };
  items: Array<{
    productId: number;
    productName: string;
    price: string;
    quantity: number;
  }>;
}

interface OrderResponse {
  order: {
    id: string;
    email: string;
    phone?: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    zipCode: string;
    totalAmount: string;
    status: string;
    createdAt: string;
  };
  items: Array<{
    id: string;
    orderId: string;
    productId: number;
    productName: string;
    price: string;
    quantity: number;
  }>;
  paymentUrl?: string;
}

interface AllOrdersResponse {
  orders: Array<{
    order: OrderResponse["order"];
    items: OrderResponse["items"];
  }>;
}

export async function createOrder(data: OrderData): Promise<OrderResponse> {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create order");
  }

  return response.json();
}

export function useCreateOrder() {
  return useMutation({
    mutationFn: createOrder,
  });
}

export async function fetchOrder(orderId: string) {
  const response = await fetch(`/api/orders/${orderId}`);
  if (!response.ok) {
    throw new Error("Order not found");
  }
  return response.json();
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrder(orderId),
    enabled: !!orderId,
    refetchInterval: 5000,
  });
}

export async function fetchAllOrders(): Promise<AllOrdersResponse> {
  const response = await fetch("/api/admin/orders");
  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }
  return response.json();
}

export function useAllOrders() {
  return useQuery({
    queryKey: ["admin", "orders"],
    queryFn: fetchAllOrders,
    refetchInterval: 10000,
  });
}

export async function updateOrderStatus(orderId: string, status: string) {
  const response = await fetch(`/api/admin/orders/${orderId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    throw new Error("Failed to update order status");
  }
  return response.json();
}

export function useUpdateOrderStatus() {
  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: string }) =>
      updateOrderStatus(orderId, status),
  });
}

export async function deleteOrder(orderId: string) {
  const response = await fetch(`/api/admin/orders/${orderId}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete order");
  }
  return response.json();
}

export function useDeleteOrder() {
  return useMutation({
    mutationFn: (orderId: string) => deleteOrder(orderId),
  });
}
