import { useState } from 'react';
function Skills(){
    const [skills, setSkills] = useState([])
    function handleSkills(e){
        const value = e.target.value 
        if(e.target.checked){
            setSkills([...skills, value])
        } else {
            setSkills(skills.filter(
                (skill => skill !== value )
            ));
        }
    }
    return(
        <>
            <label>
                <input 
                type='checkbox'
                value="HTML"
                name="skills"
                checked = {skills.includes("HTML")}
                onChange={handleSkills}
                />
                HTML
            </label>

            <label>
                <input 
                type='checkbox'
                value="CSS"
                name="skills"
                checked = {skills.includes("CSS")}
                onChange={handleSkills}
                />
                CSS
            </label>

            <label>
                <input 
                type='checkbox'
                value="JavaScript"
                name="skills"
                checked = {skills.includes("JavaScript")}
                onChange={handleSkills}
                />
                JavaScript
            </label>

            <label>
                <input 
                type='checkbox'
                value="React"
                name="skills"
                checked = {skills.includes("React")}
                onChange={handleSkills}
                />
                React
            </label>

            <label>
                <input 
                type='checkbox'
                value="PHP"
                name="skills"
                checked = {skills.includes("PHP")}
                onChange={handleSkills}
                />
                PHP
            </label>

            {
                skills.length > 0 ? (
                    <>
                        {
                            skills.map(
                                (skill)=>(
                                    <div key={skill}>
                                        <h3>{skill}</h3>
                                        <hr />

                                    </div>
                                )
                                
                            )
                            
                        } {
                            (
                                    <h4>Total skills : {skills.length }</h4>
                                )
                        }
                    </>
                ) : (
                    <>
                    <h3>No skills selected</h3>
                    </>
                )
            }
        </>
    )
}

export default Skills;