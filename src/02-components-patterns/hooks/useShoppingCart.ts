import { useState } from "react";
import { Product, ProductInCart } from "../interfaces/products.interfaces";

export function useShoppingCart() {
  const [shoppingCart, setShoppingCart] = useState<{ [key: string]: ProductInCart }>({});

  const onProductCoutnChange = ({ count, product }: { count: number; product: Product }) => {
    setShoppingCart((old) => {
      const current = old[product.id]?.count ?? 0;
      const newCount = Math.max(current + count, 0);

      if (newCount === 0) {
        const { [product.id]: _removed, ...rest } = old;
        return rest;
      }

      return {
        ...old,
        [product.id]: { ...product, count: newCount },
      };
    });
  };

  return {
    shoppingCart,
    onProductCoutnChange,
  }
}
