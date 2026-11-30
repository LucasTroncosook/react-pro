import { createContext } from "react";

import { useProduct } from "../hooks";

import styles from "../styles/styles.module.css";

import { ProductContextProps, ProductCardProps } from "../interfaces/products.interfaces";

export const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export const ProductCard = ({ product, children, className, style }: ProductCardProps) => {
  const { count, increaseBy } = useProduct();

  return (
    <Provider value={{
      count,
      increaseBy,
      product,
    }}>
      <div style={style} className={`${styles.productCard} ${className}`}>
        { children }
      </div>
    </Provider>
  )
}
