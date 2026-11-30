import { type ReactElement } from "react";
import { ShoppingPage } from "../02-components-patterns/pages";

type JSXComponent = () => ReactElement;

interface Route {
  to: string;
  path: string;
  Component:  React.LazyExoticComponent<JSXComponent> | JSXComponent;
  name: string;
}

export const routes: Route[] = [
  {
    path: "/",
    to: "/",
    Component: ShoppingPage,
    name: "Shopping Store",
  }
];
