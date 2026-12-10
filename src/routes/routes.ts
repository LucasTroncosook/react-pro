import { type ReactElement } from "react";
import { DynamicFormPage } from "../03-forms/pages";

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
    Component: DynamicFormPage,
    name: "Dynamic Form",
  }
];
