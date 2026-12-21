import { useState } from 'react';
function AddStudent({onAddStudent}){
    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [formation, setFormation] = useState("")
    const [status, setStatus] = useState("active")
    const handleSubmit = (e)=>{
        e.preventDefault();
        const newStudent = {
            id : Date.now(),
            name,
            age : Number(age),
            formation,
            status,
        };
        onAddStudent(newStudent)

        setName("")
        setAge("")
        setStatus("active")
        setFormation("")
    }
    return(
        <>
        <h1>Add student :</h1>
        <form onSubmit={handleSubmit}> 
            
            <label >
                Student Name :
                <input 
                type='text'
                value={name}
                onChange={
                    (e)=> setName(e.target.value)
                }
                required
                />
            </label>
            <br />
            <label >
                Age :
                <input 
                type='number'
                max={200}
                min={0}
                value={age}
                onChange={
                    (e)=> setAge(e.target.value)
                }
                required
                />
            </label>
            <br />
            <label >
                Formation : 
                <input
                type='text'
                value={formation}
                onChange={
                    (e)=> setFormation(e.target.value)
                }
                required
                />
            </label>
            <br />
            <div>
                <p>Student Status</p>
            <label > 
                <input 
                type='radio'
                name='studentStatus'
                value="active"
                checked={status === "active"}
                onChange={
                    (e)=> setStatus(e.target.value)
                }
                required
                />
                Active
            </label>
            <label > 
                <input 
                type='radio'
                name='studentStatus'
                value="inactive"
                checked={status === "inactive"}
                onChange={
                    (e)=> setStatus(e.target.value)
                }
                required
                />
                Inactive
            </label>
            </div>
            <button  type='submit'>
                Add student
            </button>
        </form>
        </>
    )
}

export default AddStudent;