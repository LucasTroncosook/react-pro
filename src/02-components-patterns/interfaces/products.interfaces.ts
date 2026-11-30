import type { ReactElement } from "react";
import { ProductTitleProps } from "../componets/ProductTitle";
import { ProductImageProps } from "../componets/ProductImage";
import { ProductButtonsProps } from "../componets/ProductButtons";

export interface ProductCardProps {
  product: Product;
  children?: ReactElement | ReactElement[];
  className?: string;
  style?: React.CSSProperties;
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
}

export interface ProductCardHOCProps {
  ({ product, children }: ProductCardProps): ReactElement;
  Title: (Props: ProductTitleProps) => ReactElement;
  Image: (Props: ProductImageProps) => ReactElement;
  Buttons: (Props: ProductButtonsProps) => ReactElement;
}
