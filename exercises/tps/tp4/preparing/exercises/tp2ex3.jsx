import { useState } from 'react';
function StudentsPreferences(){
    const [languages, setLanguages] = useState(["French", "English"])

    function handleLanguages(e){
        const value = e.target.value 
        if(e.target.checked){
            setLanguages(
                [...languages, value]
            )
        } else {
            setLanguages(
                languages.filter((lang) => lang !== value)
            )
        }
    }
    return(
        <>
        <h1>Choise Preferennces : </h1>
        
            <label>
                <input 
                type='checkbox'
                value="Arabic"
                name="languages"
                checked = {languages.includes("Arabic")}
                onChange={handleLanguages}
                />
                Arabic
            </label>

            <label>
                <input 
                type='checkbox'
                value="French"
                name="languages"
                checked = {languages.includes("French")}
                onChange={handleLanguages}
                />
                French
            </label>

            <label>
                <input 
                type='checkbox'
                value="English"
                name="languages"
                checked = {languages.includes("English")}
                onChange={handleLanguages}
                />
                English
            </label>

            <label>
                <input 
                type='checkbox'
                value="Tamazight"
                name="languages"
                checked = {languages.includes("Tamazight")}
                onChange={handleLanguages}
                />
                Tamazight
            </label>

            {
                languages.length < 1 ? (
                    <>
                    <h1>You must select a least one language</h1>
                    </>
                ) : (
                    
                    <>
                        
                            <h3>You select</h3> 
                            {
                            languages.map(
                                (lang)=>(
                                    (
                                        <p key={lang}>{lang}</p>
                                    )
                                )
                            )
                        }
                        <hr />
                        <p>You speak : {languages.length}languages</p>
                    </>
                )
            }
        </>
    )
}

export default StudentsPreferences;