export default function Preferences({data, handleChange}){

    return(
        <>
            <h3>Chose gender :</h3>
            <label>
                Male
                <input 
                type="radio"
                value="Male"
                name="gender"
                checked = {data.gender === "Male"}
                onChange={(e)=>handleChange("gender", e.target.value)}
                
                />
            </label>

            <label>
                Female
                <input 
                type="radio"
                value="Female"
                name="gender"
                checked = {data.gender === "Female"}
                onChange={(e)=>handleChange("gender", e.target.value)}
                
                />
            </label>
        </>
    )
}