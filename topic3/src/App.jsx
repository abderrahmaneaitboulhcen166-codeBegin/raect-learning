// function App() {
//     function handleClick() {
//         alert("Button clicked!");
//     }

//     return (
//         <button onClick={handleClick}>
//             Click me
//         </button>
//     );
// }




// import { useState } from "react";

// function App() {
//     const [name, setName] = useState("");

//     function handleChange(event) {
//         setName(event.target.value);
//     }

//     return (
//         <>
//             <input
//                 type="text"
//                 value={name}
//                 onChange={handleChange}
//             />

//             <p>Your name: {name}</p>
//         </>
//     );
// }

/* submit a form */

// function App(){
//     function handleSubmit(event){
//         event.preventDefault;
//         alert("for sumbmited");
//     }

//     return(
//         <>
//             <form onSubmit={handleSubmit}>
//                 <input type="text" />
//                 <button>
//                     sumbit form
//                 </button>
//             </form>
//         </>
//     )
// } 


import { useState} from 'react';
function App(){
    const [isFavorite, setIsFavorite] = useState(false)
    function handleFavorite(){
        setIsFavorite(prev => !prev);
    }

    return(
        <>
        <h1>hevire Parfum</h1>
        <p>price : 130 dh</p>

        <button
            onClick={handleFavorite}
        >
            {isFavorite ? "is Favorite" : "not favorite"}
        </button>
        </>
    )
}
export default App;