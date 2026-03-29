import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: CartProduct) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  replacedProduct: string | null;
  clearReplacedProduct: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('cs_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [replacedProduct, setReplacedProduct] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('cs_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: CartProduct) => {
    setItems(prev => {
      const hasOtherProduct = prev.some(item => item.id !== product.id);
      if (hasOtherProduct) {
        const oldProduct = prev.find(item => item.id !== product.id);
        if (oldProduct) {
          setReplacedProduct(oldProduct.name);
        }
      }
      // Single product rule: always replace with just the new product
      return [{ ...product, quantity: 1 }];
    });
  };

  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) { removeItem(id); return; }
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const clearCart = () => setItems([]);

  const clearReplacedProduct = () => setReplacedProduct(null);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
      replacedProduct,
      clearReplacedProduct,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de CartProvider');
  return context;
}
