import amazonPayImg from "@assets/generated_images/amazon_pay_e_gift_card.png";
import rupayImg from "@assets/generated_images/rupay_e-gift_card.png";
import shellImg from "@assets/generated_images/shell_fuel_e-gift_voucher.png";
import flipkartImg from "@assets/generated_images/flipkart_e_gift_card.png";
import cromaImg from "@assets/generated_images/croma_gift_card.png";
import amazonPrimeImg from "@assets/generated_images/amazon_prime_membership.png";
import lenskartImg from "@assets/generated_images/lenskart_gold_membership.png";
import sonyLivImg from "@assets/generated_images/sony_liv_subscription.png";
import jioHotstarImg from "@assets/generated_images/jiohotstar_subscription.png";
import ajioImg from "@assets/generated_images/ajio_gift_card.png";
import nykaaImg from "@assets/generated_images/nykaa_gift_card.png";
import bookmyshowImg from "@assets/generated_images/bookmyshow_voucher.png";
import hpPayImg from "@assets/generated_images/hp_pay_gift_card.png";
import phonePeImg from "@assets/generated_images/phonepe_gift_card.png";
import myntraImg from "@assets/generated_images/myntra_gift_card_image.png";

export interface PriceVariant {
  id: string;
  label: string;
  price: number;
  originalPrice: number;
  discount?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  discount?: string;
  variants?: PriceVariant[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Amazon Pay E-Gift Card",
    price: 99.00,
    originalPrice: 100.00,
    description: "The perfect gift for anyone. Use it for shopping on Amazon.in, bill payments, recharges, and more. Instant delivery and easy redemption.",
    image: amazonPayImg,
    category: "Gift Cards",
    discount: "1% OFF",
    variants: [
      { id: "amazon-100", label: "₹100", price: 99.00, originalPrice: 100.00, discount: "1% OFF" },
      { id: "amazon-250", label: "₹250", price: 247.50, originalPrice: 250.00, discount: "1% OFF" },
      { id: "amazon-500", label: "₹500", price: 495.00, originalPrice: 500.00, discount: "1% OFF" },
      { id: "amazon-1000", label: "₹1000", price: 990.00, originalPrice: 1000.00, discount: "1% OFF" },
      { id: "amazon-2000", label: "₹2000", price: 1980.00, originalPrice: 2000.00, discount: "1% OFF" },
      { id: "amazon-5000", label: "₹5000", price: 4950.00, originalPrice: 5000.00, discount: "1% OFF" },
      { id: "amazon-10000", label: "₹10000", price: 9900.00, originalPrice: 10000.00, discount: "1% OFF" },
    ]
  },
  {
    id: 2,
    name: "RuPay E-Gift Card",
    price: 496.00,
    originalPrice: 500.00,
    description: "Versatile E-Gift Card valid for online transactions. Accepted at websites supporting RuPay. Cannot be used on Woohoo.in.",
    image: rupayImg,
    category: "Gift Cards",
    discount: "1% OFF"
  },
  {
    id: 3,
    name: "Shell Fuel E-Gift Voucher",
    price: 980.00,
    originalPrice: 1000.00,
    description: "Fuel up your journey with Shell. Redeemable at Shell stations for fuel and lubricants. A practical gift for drivers.",
    image: shellImg,
    category: "Fuel",
    discount: "2% OFF"
  },
  {
    id: 4,
    name: "Flipkart E-Gift Card",
    price: 99.00,
    originalPrice: 100.00,
    description: "Shop for millions of products on Flipkart. Electronics, fashion, home essentials, and more. Valid for 12 months.",
    image: flipkartImg,
    category: "Shopping",
    discount: "1% OFF",
    variants: [
      { id: "flipkart-100", label: "₹100", price: 99.00, originalPrice: 100.00, discount: "1% OFF" },
      { id: "flipkart-250", label: "₹250", price: 247.50, originalPrice: 250.00, discount: "1% OFF" },
      { id: "flipkart-500", label: "₹500", price: 495.00, originalPrice: 500.00, discount: "1% OFF" },
      { id: "flipkart-1000", label: "₹1000", price: 990.00, originalPrice: 1000.00, discount: "1% OFF" },
      { id: "flipkart-2000", label: "₹2000", price: 1980.00, originalPrice: 2000.00, discount: "1% OFF" },
      { id: "flipkart-5000", label: "₹5000", price: 4950.00, originalPrice: 5000.00, discount: "1% OFF" },
      { id: "flipkart-10000", label: "₹10000", price: 9900.00, originalPrice: 10000.00, discount: "1% OFF" },
    ]
  },
  {
    id: 5,
    name: "Croma Gift Card",
    price: 980.00,
    originalPrice: 1000.00,
    description: "Shop for the latest electronics and appliances at Croma stores and online. Instant redemption and secure payments.",
    image: cromaImg,
    category: "Electronics",
    discount: "2% OFF"
  },
  {
    id: 6,
    name: "Amazon Prime Membership",
    price: 1499.00,
    originalPrice: 1499.00,
    description: "Enjoy free fast delivery, Prime Video, ad-free music, and exclusive deals. The ultimate subscription for entertainment and shopping.",
    image: amazonPrimeImg,
    category: "Subscriptions",
    discount: "Best Value"
  },
  {
    id: 7,
    name: "Lenskart Gold Membership",
    price: 0.00,
    originalPrice: 600.00,
    description: "Get Buy 1 Get 1 Free on eyewear. Exclusive access to premium collections and faster delivery. Valid for 1 year.",
    image: lenskartImg,
    category: "Subscriptions",
    discount: "100% OFF"
  },
  {
    id: 8,
    name: "Sony LIV Monthly",
    price: 238.00,
    originalPrice: 399.00,
    description: "Stream live sports, exclusive originals, and blockbuster movies. High-quality entertainment on your favorite devices.",
    image: sonyLivImg,
    category: "Subscriptions",
    discount: "40% OFF"
  },
  {
    id: 9,
    name: "JioHotstar Quarterly",
    price: 272.00,
    originalPrice: 299.00,
    description: "Watch live cricket, international hits, and exclusive Hotstar Specials. Entertainment for the whole family.",
    image: jioHotstarImg,
    category: "Subscriptions",
    discount: "9% OFF"
  },
  {
    id: 10,
    name: "AJIO Gift Card",
    price: 465.00,
    originalPrice: 500.00,
    description: "Explore the trendiest fashion styles. Redeemable on AJIO for clothing, footwear, and accessories from top brands.",
    image: ajioImg,
    category: "Fashion",
    discount: "7% OFF"
  },
  {
    id: 11,
    name: "Nykaa Gift Card",
    price: 1840.00,
    originalPrice: 2000.00,
    description: "The ultimate beauty destination. Shop for makeup, skincare, haircare, and wellness products. Perfect for self-care.",
    image: nykaaImg,
    category: "Fashion",
    discount: "8% OFF"
  },
  {
    id: 12,
    name: "BookMyShow Voucher",
    price: 450.00,
    originalPrice: 500.00,
    description: "Book tickets for movies, events, plays, and sports. Enjoy the best entertainment experiences in your city.",
    image: bookmyshowImg,
    category: "Entertainment",
    discount: "10% OFF"
  },
  {
    id: 13,
    name: "HP Pay Gift Card",
    price: 48.00,
    originalPrice: 50.00,
    description: "Add funds to your HP Pay wallet for payments at HPCL petrol pumps and HP Gas distributorships. Convenient way to manage fuel expenses with exciting rewards.",
    image: hpPayImg,
    category: "Fuel",
    discount: "4% OFF",
    variants: [
      { id: "hp-50", label: "₹50 Coupon", price: 48.00, originalPrice: 50.00, discount: "4% OFF" },
      { id: "hp-100", label: "₹100 Coupon", price: 96.00, originalPrice: 100.00, discount: "4% OFF" },
      { id: "hp-250", label: "₹250 Coupon", price: 240.00, originalPrice: 250.00, discount: "4% OFF" },
      { id: "hp-500", label: "₹500 Coupon", price: 480.00, originalPrice: 500.00, discount: "4% OFF" },
      { id: "hp-1000", label: "₹1000 Coupon", price: 990.00, originalPrice: 1000.00, discount: "1% OFF" },
      { id: "hp-2000", label: "₹2000 Coupon", price: 1980.00, originalPrice: 2000.00, discount: "1% OFF" },
    ]
  },
  {
    id: 14,
    name: "PhonePe E-Gift Card",
    price: 20.00,
    originalPrice: 20.00,
    description: "PhonePe digital wallet gift card. Link it to your PhonePe account and use the balance for payments at eligible merchants. Valid till December 2026.",
    image: phonePeImg,
    category: "Gift Cards",
    variants: [
      { id: "phonepe-20", label: "₹20", price: 20.00, originalPrice: 20.00 },
      { id: "phonepe-30", label: "₹30", price: 30.00, originalPrice: 30.00 },
      { id: "phonepe-50", label: "₹50", price: 50.00, originalPrice: 50.00 },
      { id: "phonepe-100", label: "₹100", price: 100.00, originalPrice: 100.00 },
      { id: "phonepe-250", label: "₹250", price: 250.00, originalPrice: 250.00 },
      { id: "phonepe-500", label: "₹500", price: 500.00, originalPrice: 500.00 },
      { id: "phonepe-1000", label: "₹1000", price: 1000.00, originalPrice: 1000.00 },
      { id: "phonepe-2000", label: "₹2000", price: 2000.00, originalPrice: 2000.00 },
    ]
  },
  {
    id: 15,
    name: "Myntra Gift Voucher",
    price: 99.00,
    originalPrice: 100.00,
    description: "Shop the latest fashion trends on Myntra. Choose from top brands in clothing, footwear, accessories, and more. Perfect gift for fashion lovers.",
    image: myntraImg,
    category: "Fashion",
    discount: "1% OFF",
    variants: [
      { id: "myntra-100", label: "₹100", price: 99.00, originalPrice: 100.00, discount: "1% OFF" },
      { id: "myntra-250", label: "₹250", price: 247.50, originalPrice: 250.00, discount: "1% OFF" },
      { id: "myntra-500", label: "₹500", price: 495.00, originalPrice: 500.00, discount: "1% OFF" },
      { id: "myntra-1000", label: "₹1000", price: 990.00, originalPrice: 1000.00, discount: "1% OFF" },
      { id: "myntra-2000", label: "₹2000", price: 1980.00, originalPrice: 2000.00, discount: "1% OFF" },
      { id: "myntra-5000", label: "₹5000", price: 4950.00, originalPrice: 5000.00, discount: "1% OFF" },
    ]
  }
];
