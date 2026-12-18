
import { useState } from 'react';
// ProductList componenet
function ProductList(){
    const [products, setProducts] = useState(
        [
            { id: 1, name: "Hevir", price: 130, available: true },
            { id: 2, name: "Oud", price: 180, available: false },
            { id: 3, name: "Rose", price: 150, available: true }
        ]
    )
    return(
        <>
            {
                products.map(
                    (product)=>(
                            <div key={product.id}>
                                <h1>Product :{product.name}</h1>
                                <h2>price{product.price}</h2>
                                <h3>{
                                    product.available 
                                    ? "In stock"
                                    : "Out of stock"
                                }
                                </h3>
                            </div>
                    )
                )
            }
        </>
    )
}

export default ProductList;