import {useState,  useEffect } from "react";

// exercises :
export default function ProductExplorer(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState("")
    const result = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
);
    // fetching
    useEffect(
        ()=>{
            async function loadProducts() {
                try{
                    const res = await fetch('https://dummyjson.com/products');
                    if(!res.ok){
                        throw new Error("failed to load products");
                    }
                    const data = await res.json();
                    setProducts(data.products)

                } catch(err){
                    setError(err.message)
                } finally{
                    setLoading(false)
                }

            } 
            loadProducts();
        },[]
    )
    if(loading) return <p>Loading products ...</p>
    if(error) return <p>Error : {error}</p>
    return(
        <>
            <label>
                Search for a product by product title:{" "}
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </label>


            {products.map(
                (product)=>(
                    <div key={product.id}>
                        <h1>Product title : {product.title}</h1>
                        <h3>Category : {product.category}</h3>
                        <p>Descreption : {product.description}</p>
                        <p>Rating :{product.reviews[0].rating}</p>
                    </div>
                )
            )}
            <hr />

            <div>
                    <h1>Results:</h1>
                    {result.length > 0 ? (
                    result.map((resu) => (
                        <div key={resu.id}>
                        <h3>{resu.title}</h3>
                        <p>{resu.description}</p>
                        </div>
                    ))
                    ) : (
                    <p>No matching products found.</p>
                    )}
            </div>
        </>
    )
}