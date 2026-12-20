// import { useState, useEffect} from 'react'
// function App(){
//     const [count, setCount] = useState(0)
//     useEffect(
//         ()=>{
//             console.log('component rendered');
//         }, [price]
//     )

//     return(
//         <>
//             <h1>{count}</h1>

//             <button
//                 onClick={()=>setCount(count + 1)}
//             >
//                 Increase
//             </button>
//         </>
//     )
// }

import { useState, useEffect } from 'react';
function App(){
    const [price, setPrice] = useState(130);
    useEffect(
        ()=>{
            console.log("price changed", price)
        }, [price]
    )
    return(
        <>
            <h1>{price} DH</h1>
            <button
            onClick={
                ()=>setPrice(price + 10)
            }
            >
                Increase Price
            </button>
        </>

    )
}

export default App;