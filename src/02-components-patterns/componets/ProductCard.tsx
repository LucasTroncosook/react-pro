import { createContext } from "react";

import { useProduct } from "../hooks";

import styles from "../styles/styles.module.css";

import { ProductContextProps, ProductCardProps } from "../interfaces/products.interfaces";

export const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export const ProductCard = ({ product, children, className, style, onChange, value, initialValues }: ProductCardProps) => {
  const { count, increaseBy, maxCount, isMaxCountReached, reset } = useProduct({ onChange, product, value, initialValues });

  return (
    <Provider value={{
      count,
      increaseBy,
      product,
      maxCount,
    }}>
      <div style={style} className={`${styles.productCard} ${className}`}>
        {
          children({
            count,
            isMaxCountReached,
            reset,
            maxCount: initialValues?.maxCount,
            product,
            increaseBy
          })
        }
      </div>
    </Provider>
  )
}
