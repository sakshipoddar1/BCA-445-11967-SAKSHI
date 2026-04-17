import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartItem {
  variantId: number;
  productId: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variantName: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  decreaseItem: (variantId: number) => void; // 👈 New Action
  removeItem: (variantId: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) => {
        set((state) => {
          const existingItem = state.items.find(
            (i) => i.variantId === newItem.variantId,
          );

          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.variantId === newItem.variantId
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i,
              ),
            };
          } else {
            return { items: [...state.items, newItem] };
          }
        });
      },

      // 👇 New Logic: Decrease Quantity
      decreaseItem: (variantId) => {
        set((state) => ({
          items: state.items.map((i) => {
            if (i.variantId === variantId && i.quantity > 1) {
              return { ...i, quantity: i.quantity - 1 };
            }
            return i;
          }),
        }));
      },

      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0,
        );
      },
    }),
    {
      name: "shopping-cart",
    },
  ),
);
