import { useEffect, useRef, useState } from "react";
import { Product, OnChangeArgs } from "../interfaces/products.interfaces";

interface useProductArgs {
  product: Product;
  onChange?: (args: OnChangeArgs) => void;
  value?: number;
}

export function useProduct({ product, onChange, value = 0 }: useProductArgs) {
  const [count, setCount] = useState(value);

  const isControlled = useRef(!!onChange);

  const increaseBy = (value: number) => {
    if (isControlled.current) {
      return onChange!({ count: value, product })
    }

    const newValue = Math.max(count + value, 0);

    setCount(newValue);

    onChange && onChange({ count: newValue, product });
  };

  useEffect(() => {
    setCount(value)
  }, [value])

  return {
    count,
    increaseBy,
  }
}
