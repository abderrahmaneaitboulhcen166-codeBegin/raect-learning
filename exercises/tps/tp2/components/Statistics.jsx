function Statistics(){
    const projects = 15;
    const clients = 8;
    const employees = 4;
    return(
        <>
            <h1>Number of projects : {projects}</h1>
            <h2>Number of clients : {clients}</h2>
            <h3>Number of employees : {employees}</h3>
            <p>Total of Statistics : {projects + clients + employees}</p>
        </>
    )
}
export default Statistics;