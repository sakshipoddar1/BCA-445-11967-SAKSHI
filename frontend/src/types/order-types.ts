export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  variant: {
    name: string;
    product: {
      name: string;
      imageUrls: string[];
      slug: string;
    };
  };
}

// Define the structure of your JSON shippingAddress from Prisma
export interface ShippingAddress {
  name?: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: number;
  orderNumber: string;
  subtotal: number;
  taxTotal: number;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  shippingAddress: ShippingAddress;
  createdAt: string;
  items: OrderItem[];
  user?: {
    // Useful if you populate the user object from the backend
    fullName: string;
    email: string;
  };
}
