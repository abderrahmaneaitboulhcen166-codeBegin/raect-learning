import { useState } from 'react';

function WinterProducts() {
    const [products, setProducts] = useState([
        { id: 1, name: "Hevir", category: "Winter", price: 130 },
        { id: 2, name: "Oud", category: "Winter", price: 180 },
        { id: 3, name: "Rose", category: "Summer", price: 150 },
        { id: 4, name: "Musk", category: "Summer", price: 200 }
]);
    const winterProducts = products.filter((product) => product.category !== 'Summer');

    return (
    <>
        <h1>Winter Products</h1>
        {/* Only winter products */}
        {winterProducts.length > 0 ? (
        <>
            {winterProducts.map((product) => (
            <div key={product.id}>
                <h2>fragrance: {product.name}</h2>
            </div>
            ))}
            <p>all products showed</p>
        </>
        ) : (
        <p>No winter product found</p>
        )}
    </>
    );
}

export default WinterProducts;