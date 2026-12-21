import { useState } from 'react';
function StudentProfile(){
    const [gender, setGender ] = useState("");
    return(
        <>
            <h1>Chose your gender :</h1>

            <label>
                <input
                    type="radio"
                    value="Male"
                    name="gender"
                    checked={gender === "Male"}
                    onChange={(e)=>setGender(e.target.value)}
                />
                Male
            </label>

            <label>
                <input
                    type="radio"
                    value="Female"
                    name="gender"
                    checked={gender === "Female"}
                    onChange={(e)=>setGender(e.target.value)}
                />
                Female
            </label>

            {
                gender === "" ? (
                        <>
                            <h3>Please Select your gender </h3>
                        </>
                ) : (
                        <>
                            <h3>Your gender is : {gender}</h3>
                        
                        </>
                )
            }
        </>


    )
}

export default StudentProfile;