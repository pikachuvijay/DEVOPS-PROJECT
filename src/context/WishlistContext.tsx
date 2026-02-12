import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { Product } from '@/data/products';

const WISHLIST_STORAGE_KEY = 'velure_wishlist';

interface WishlistContextType {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  totalItems: number;
  isLoading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

// Load wishlist from localStorage
const loadWishlistFromStorage = (): Product[] => {
  try {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (error) {
    console.error('Failed to load wishlist from storage:', error);
  }
  return [];
};

// Save wishlist to localStorage
const saveWishlistToStorage = (items: Product[]) => {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save wishlist to storage:', error);
  }
};

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load wishlist from storage on mount
  useEffect(() => {
    const storedItems = loadWishlistFromStorage();
    setItems(storedItems);
    setIsLoading(false);
  }, []);

  // Save wishlist to storage whenever items change
  useEffect(() => {
    if (!isLoading) {
      saveWishlistToStorage(items);
    }
  }, [items, isLoading]);

  const addToWishlist = useCallback((product: Product) => {
    setItems((prev) => (prev.find((i) => i.id === product.id) ? prev : [...prev, product]));
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== productId));
  }, []);

  const isInWishlist = useCallback((productId: string) => items.some((i) => i.id === productId), [items]);

  const clearWishlist = useCallback(() => {
    setItems([]);
    localStorage.removeItem(WISHLIST_STORAGE_KEY);
  }, []);

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isInWishlist, clearWishlist, totalItems: items.length, isLoading }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
