import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../componets";

import { products } from "../data/products";

const product = products[0];

import '../styles/custom-styles.css';

export const ShoppingPage = () => {

  return (
    <div>
      <h1>Shopping Store</h1>
      <hr />
        <ProductCard
          key={product.id}
          product={product}
          className="bg-dark"
          initialValues={{
            count: 4,
            maxCount: 10,
          }}
        >
          {
            ({ reset, increaseBy, isMaxCountReached, count }) => (
              <>
                <ProductTitle className="text-white"/>
                <ProductImage className="custom-image"/>
                <ProductButtons className="custom-buttons" />

                <button onClick={reset}>Reset</button>
                <button onClick={() => increaseBy(+2)}>+2</button>

                {isMaxCountReached && <button onClick={() => increaseBy(-2)}> -2 </button>}
                <span>{count}</span>
              </>
            )
          }
        </ProductCard>
    </div>
  )
}
