// exercise 3 :
// having this code 
import { useState } from "react";

function App() {
    const [products, setProducts] = useState([
        "Hevir",
        "Oud",
        "Rose"
    ]);

    const [count, setCount] = useState(0);

    // Your code here

    return (
        <>
            <h1>ELVOPARFUM</h1>

            {/* Display products */}
            {
                products.map(
                        (product, index )=> (
                        <h1 key={product}>
                            {index + 1}. {product}
                        </h1>
                    )
                )
            }

            {/* Add product button */}
            <button
            onClick={() => setProducts([...products, "muusk"])}
            >
                Add musk
            </button>

            {/* Remove Oud button */}
            <button
                onClick={
                    ()=>(
                        setProducts(products.filter(product => product !== "Oud")
                    ))
                }
            >

                remove Oud
            </button>

            {/* Increment count button */}
            <button
            onClick={()=>setCount(prevCount => prevCount + 3)}
            >
                increment count by 3
            </button>

            <h2>Count: {count}</h2>
        </>
    );
}

export default App;

/* 
explication :

ou must use the setter function because React does not detect direct variable changes, meaning your UI will never re-render to show the new data.


*/