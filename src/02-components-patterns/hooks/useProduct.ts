import { useEffect, useRef, useState } from "react";
import { Product, OnChangeArgs, InitialValues } from "../interfaces/products.interfaces";

interface useProductArgs {
  product: Product;
  onChange?: (args: OnChangeArgs) => void;
  value?: number;
  initialValues?: InitialValues;
}

export function useProduct({ product, onChange, value = 0, initialValues }: useProductArgs) {
  const [count, setCount] = useState<number>(initialValues?.count ?? value);

  const isMonted = useRef(false);

  const increaseBy = (value: number) => {

    let newValue = Math.max(count + value, 0);

    if (initialValues?.maxCount) {
      newValue = Math.min(newValue, initialValues.maxCount)
    }

    setCount(newValue);

    onChange && onChange({ count: newValue, product });
  };

  const reset = () => {
    setCount(initialValues?.count ?? value)
  }

  useEffect(() => {
    if (isMonted.current) return;

    setCount(value)
  }, [value])

  useEffect(() => {
    isMonted.current = true;
  }, [])

  return {
    count,
    increaseBy,
    maxCount: initialValues?.maxCount,
    isMaxCountReached: !!initialValues?.count && initialValues.maxCount === count,
    reset,
  }
}
