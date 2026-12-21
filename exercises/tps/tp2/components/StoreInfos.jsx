function StoreInfo(){
    const agencyName = "wasla Agency";
    const year = 2026;
    const servicesCount = 5;
    const descreption = "We build modern digital experiences";
    return(
        <>
            <h1>Agency name : {agencyName}</h1>
            <br />
            <p>descreption : {descreption}</p>
            <br />
            <h4>Current year : {year}</h4>
            <br />
            <p>Number of services : {servicesCount}</p>
            <br />
            <p>result of calculation is : {servicesCount * 2} </p>
        </>
    )
}

export default StoreInfo;