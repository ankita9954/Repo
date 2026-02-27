import crypto from "crypto";

const HELEKET_API_URL = "https://api.heleket.com/v1";

interface CreateInvoiceParams {
  amount: string;
  currency: string;
  orderId: string;
  callbackUrl: string;
  returnUrl: string;
}

interface HeleketInvoiceResponse {
  uuid: string;
  order_id: string;
  amount: string;
  currency: string;
  payment_status: string;
  url: string;
  address: string;
  network: string;
  expired_at: number;
  is_final: boolean;
}

function generateSignature(data: string, apiKey: string): string {
  const base64Data = Buffer.from(data).toString("base64");
  return crypto.createHash("md5").update(base64Data + apiKey).digest("hex");
}

export async function createHeleketInvoice(params: CreateInvoiceParams): Promise<HeleketInvoiceResponse> {
  const merchantId = process.env.HELEKET_MERCHANT_ID;
  const apiKey = process.env.HELEKET_API_KEY;

  if (!merchantId || !apiKey) {
    throw new Error("Heleket credentials not configured");
  }

  const payload = {
    amount: params.amount,
    currency: params.currency,
    order_id: params.orderId,
    url_callback: params.callbackUrl,
    url_return: params.returnUrl,
    discount_percent: -1,
  };

  const jsonData = JSON.stringify(payload);
  const signature = generateSignature(jsonData, apiKey);

  const response = await fetch(`${HELEKET_API_URL}/payment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      merchant: merchantId,
      sign: signature,
    },
    body: jsonData,
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error("Heleket API error:", errorData);
    throw new Error(`Heleket API error: ${response.status}`);
  }

  const result = await response.json();
  return result.result || result;
}

export function verifyHeleketWebhook(body: object, receivedSign: string): boolean {
  const apiKey = process.env.HELEKET_API_KEY;
  if (!apiKey) return false;

  const jsonData = JSON.stringify(body);
  const expectedSign = generateSignature(jsonData, apiKey);
  return expectedSign === receivedSign;
}
