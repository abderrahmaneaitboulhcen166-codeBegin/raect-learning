import { useState } from "react";

// exercise 1 : 
function LanguageSelector(){
    const [lang, setLang] = useState("")
    return(
        <>
            <h1>Select Language :</h1>
            <label>
                <input
                    type="radio"
                    value="Arabic"
                    name="languages"
                    checked={lang === "Arabic"}
                    onChange={(e)=>setLang(e.target.value)}
                />
                Arabic
            </label>

            <label>
                <input
                    type="radio"
                    value="English"
                    name="languages"
                    checked={lang === "English"}
                    onChange={(e)=>setLang(e.target.value)}
                />
                English
            </label>


            <label>
                <input
                    type="radio"
                    value="Frensh"
                    name="languages"
                    checked={lang === "Frensh"}
                    onChange={(e)=>setLang(e.target.value)}
                />
                Frensh
            </label>

        {
            lang && (
                <>
                    <h2>Selected lang : {lang}</h2>
                </>
            )
        }
        </>
    )
}

export default LanguageSelector;