function Header(){
    const companyName = "wasla";
    const location = "casablanca";
    const foundedYear = 2025;
    return(
        <>
            <h1>Company Name : {companyName}</h1>
            <h3>Location : {location}</h3>
            <h4>Founded Yaer : {foundedYear}</h4>
        </>
    )
}
export default Header;