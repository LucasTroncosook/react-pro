import type { ReactElement } from "react";
import { ProductTitleProps } from "../componets/ProductTitle";
import { ProductImageProps } from "../componets/ProductImage";
import { ProductButtonsProps } from "../componets/ProductButtons";

export interface InitialValues {
  count?: number;
  maxCount?: number;
}

export interface ProductCardProps {
  product: Product;
  // children?: ReactElement | ReactElement[];
  children: (args: ProductCartHandlers) => ReactElement;
  className?: string;
  style?: React.CSSProperties;
  onChange?: (args: OnChangeArgs) => void;
  value?: number;
  initialValues?: InitialValues;
}

export interface Product {
  id: string;
  title: string;
  img?: string;
}

export interface ProductContextProps {
  count: number;
  increaseBy: (value: number) => void;
  product: Product;
  maxCount?: number;
}

export interface ProductCardHOCProps {
  ({ product, children }: ProductCardProps): ReactElement;
  Title: (Props: ProductTitleProps) => ReactElement;
  Image: (Props: ProductImageProps) => ReactElement;
  Buttons: (Props: ProductButtonsProps) => ReactElement;
}

export interface ProductInCart extends Product {
  count: number;
}

export interface OnChangeArgs {
  product: Product;
  count: number;
}

export interface ProductCartHandlers {
  count: number;
  isMaxCountReached: boolean;
  maxCount?: number;
  product: Product;

  increaseBy: (value: number) => void;
  reset: () => void;
}
