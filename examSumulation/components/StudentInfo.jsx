export default function StudentInfo({name, handleChange}){
    return(
        <>
            <label>
                Enter Name :
                <input 
                    type="text"
                    value={name}
                    onChange={(e)=>handleChange(e.target.value)}
                    />
            </label>

            <h1>Your name is :</h1><p>{name}</p>
        
        </>
    )
}