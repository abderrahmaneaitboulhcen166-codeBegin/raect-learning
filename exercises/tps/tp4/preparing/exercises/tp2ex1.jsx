// topic 2 exercise one :
import { useState } from 'react';
function Hobbies(){
    const [hobbies, setHobbies ] = useState([])

    function handleHobbiesChange(e){
        const value = e.target.value;

        if(e.target.checked){
            setHobbies(
                [...hobbies, value]
            )
        } else {
            setHobbies(
                    hobbies.filter((hobbie)=> hobbie !== value)
                )
        }
    }
    return(
        <>
            <label>
                <input
                    type='checkbox'
                    name="hobbies"
                    value="Football"
                    checked = { hobbies.includes("Football")}
                    onChange={handleHobbiesChange}    
                />
                Football
            </label>

            <label>
                <input
                    type='checkbox'
                    name="hobbies"
                    value="Gaming"
                    checked = { hobbies.includes("Gaming")}
                    onChange={handleHobbiesChange}    
                />
                Gaming
            </label>

            <label>
                <input
                    type='checkbox'
                    name="hobbies"
                    value="Reading"
                    checked = { hobbies.includes("Reading")}
                    onChange={handleHobbiesChange}    
                />
                Reading 
            </label>

            {
                hobbies.length > 0 ? (
                    <>
                        <h3>Selected lang are</h3>
                        <ul>
                            {
                                hobbies.map(
                                    (hobbie, index) => (
                                        <li key={index}>{hobbie}</li>
                                    )
                                )
                            }
                        </ul>
                    </>
                ) : (
                    <>
                        <h3>No selected Hobbies</h3>
                    </>
                )
            }
        </>
    )
}
export default Hobbies;