function PersonalInfo({data, handleChange}){
    return(
        <>
            <label>
                Name : 
                <input 
                type="text"
                value={data.name}
                onChange={(e)=>handleChange("name", e.target.value)}
                />
            </label>

            <label>
                Email : 
                <input 
                type="email"
                value={data.email}
                onChange={(e)=>handleChange("email", e.target.value)}
                />
            </label>

            <label>
                gender : 
                
            </label>
        </>
    )
}
export default PersonalInfo;