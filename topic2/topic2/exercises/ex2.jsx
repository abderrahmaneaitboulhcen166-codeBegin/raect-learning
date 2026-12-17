// product card componenet
// function ProductCard({name, price= 130, descreption}){
//     return(
//         <>
//         <h1>This is Product Crad Componenet : </h1>
//             <h3>The product name is : {name}</h3>
//             <p>The product price is : {price}</p>
//             <p>The product descreption is : {descreption}</p>
//         </>
//     )
// }
// export default ProductCard;

// App component file App.jsx
import ProductCard from './componenets/ProductCard';
function App(){
    return(
        <>
        <ProductCard name="Hevir" price={180} descreption="winter fragrance" />
        <ProductCard name="Oud" price={180} descreption="Luxury  fragrance" />
        <ProductCard name="Oud" descreption="Floral  fragrance" />
        </>
    )
}
export default App;