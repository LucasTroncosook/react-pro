import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../componets";
import { useShoppingCart } from "../hooks/useShoppingCart";

import { products } from "../data/products";

import '../styles/custom-styles.css';

export const ShoppingPage = () => {
  const { shoppingCart, onProductCoutnChange } = useShoppingCart();

  return (
    <div>
      <h1>Shopping Store</h1>
      <hr />
      <div style={{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap"
      }}>

        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            className="bg-dark"
            onChange={onProductCoutnChange}
            value={shoppingCart[product.id]?.count || 0}
          >
            <ProductTitle className="text-white"/>
            <ProductImage className="custom-image"/>
            <ProductButtons className="custom-buttons"/>
          </ProductCard>
        ))}

      </div>
      <div className="shopping-cart">
        {Object.entries(shoppingCart).map(([key, productInCart]) => (
            <ProductCard
              key={key}
              product={productInCart}
              className="bg-dark"
              style={{ width: "100px" }}
              value={productInCart.count}
              onChange={onProductCoutnChange}
            >
              <ProductImage className="custom-image" />
              <ProductButtons className="custom-buttons" />
            </ProductCard>
          ))}
      </div>
    </div>
  )
}
