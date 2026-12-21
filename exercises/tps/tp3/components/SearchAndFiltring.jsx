import { useState } from "react";

function SearchAndFiltring({students}){
    const [search, setSearch] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault()
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
        <label >
            Serach by name :
        <input 
        type="text"
        value={search}
        onChange={
            (e) => setSearch(e.target.value)
        }
        />
        </label>
        </form>
        </>
    )
}

export default SearchAndFiltring;