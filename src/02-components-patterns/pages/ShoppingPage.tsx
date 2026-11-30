import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../componets"
import '../styles/custom-styles.css';

const product = {
  id: "1",
  title: "Coffee Mug - Card",
  img: "./coffee-mug.png"
}

export const ShoppingPage = () => {
  return (
    <div>
      <h1>Shopping Store</h1>
      <hr />
      <div style={{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap"
      }}>

        <ProductCard product={product} >
          <ProductCard.Image />
          <ProductCard.Title title="Coffee Mug" />
          <ProductCard.Buttons />
        </ProductCard>

        <ProductCard product={product} className="bg-dark">
          <ProductTitle className="text-white"/>
          <ProductImage className="custom-image"/>
          <ProductButtons className="custom-buttons"/>
        </ProductCard>

      </div>
    </div>
  )
}
