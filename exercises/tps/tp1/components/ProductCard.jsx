import { Profiler } from "react";

function ProductCard(){
    const products = [
        { id: 1, name: "Hevir", price: 120 },
        { id: 2, name: "Oud", price: 300 },
        { id: 3, name: "Rose", price: 180 },
];

    return(
        <>
            {
                products.map(
                    (product)=>(
                        <div key={product.id}>
                            <h1>Name :{product.name}</h1>
                            <h2>Price :{product.price}</h2>
                        </div>
                    )
                )
            }
        </>
    )
}
export default ProductCard;