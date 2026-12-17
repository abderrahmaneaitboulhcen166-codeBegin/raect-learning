// exercise 2
// build three components 
// component1 Navbar
function Navbar(){
    return(
        <h1>Elvoparfum store</h1>
    )
}

// component 2 MainConetent
function MainContent(){
    const price = 130;
    return(
        <>
        <h1>welcome</h1>
        <p>
            price is : {price}
        </p>
        </>
    )
}

// componenet 3 Footer
function Footer(){
    return(
        <h3>Coopyright 2026 elvoparfum</h3>
    )
}


// App Compoenet
function App(){
    return(
        <>
        <Navbar />
        <MainContent />
        <Footer />
        </>
    )
}

export default App;