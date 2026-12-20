// // function App() {
// //     function handleClick() {
// //         alert("Button clicked!");
// //     }

// //     return (
// //         <button onClick={handleClick}>
// //             Click me
// //         </button>
// //     );
// // }






// import { useState } from 'react';

import { useState } from "react";

function App() {
    const [cartQuantity, setCartQuantity] = useState(0);

    const total = cartQuantity * 130;

    function increment() {
        setCartQuantity(prev => prev + 1);
    }

    function decrease() {
        setCartQuantity(prev => Math.max(0, prev - 1));
    }

    return (
        <>
            <h1>Shopping Cart</h1>

            <h2>Quantity: {cartQuantity}</h2>
            <h2>Total: {total} DH</h2>

            <button onClick={increment}>
                Add
            </button>

            <button onClick={decrease}>
                Remove
            </button>
        </>
    );
}

export default App;
// /* submit a form */

// // function App(){
// //     function handleSubmit(event){
// //         event.preventDefault;
// //         alert("for sumbmited");
// //     }

// //     return(
// //         <>
// //             <form onSubmit={handleSubmit}>
// //                 <input type="text" />
// //                 <button>
// //                     sumbit form
// //                 </button>
// //             </form>
// //         </>
// //     )
// // } 


// import { useState} from 'react';
// function App(){
//     const [isFavorite, setIsFavorite] = useState(false)
//     function handleFavorite(){
//         setIsFavorite(prev => !prev);
//     }

//     return(
//         <>
//         <h1>hevire Parfum</h1>
//         <p>price : 130 dh</p>

//         <button
//             onClick={handleFavorite}
//         >
//             {isFavorite ? "is Favorite" : "not favorite"}
//         </button>
//         </>
//     )
// }
// export default App;
