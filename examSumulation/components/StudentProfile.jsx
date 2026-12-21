export default function StudentProfile({student, handleChange}){
    return(
        <>
            <label>
                Enter your name :
                <input
                    type="text"
                    value={student.name}
                    onChange={(e)=>handleChange("name" ,e.target.value)}
                    required
                />
            </label>

            <label>
                Enter your Email :
                <input
                    type="email"
                    value={student.email}
                    onChange={(e)=>handleChange("email",e.target.value)}
                    required
                />
            </label>

            <label>
                Enter your age :
                <input
                    type="number"
                    value={student.age}
                    onChange={(e)=>handleChange("age",e.target.value)}
                    required
                />
            </label>

            {
                (!student.name.trim() ||
                !student.email.trim() ||
                !String(student.age).trim()) ? (
                    <p>Enter your infos</p>
                ): (
                    <>
                        Name : {student.name}
                        age : {student.age}
                        email : {student.email}
                    </>
                )
            }
        </>
    )
}
