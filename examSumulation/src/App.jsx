//ex1 
// import { useState } from 'react'
// import StudentInfo from '../components/StudentInfo'
// function App(){
//   const [studentName, setStudentName] = useState("")
//   function handleNameChange(newName){
//     setStudentName(newName);

//   }
//   return(
//     <>
//       <StudentInfo name={studentName} handleChange = {handleNameChange} />
//     </>
//   )
// }
// export default App;


// ex2
// import { useState } from 'react'
// import StudentProfile from '../components/StudentProfile'
// function App (){
//   const [student, setStudent] = useState({
//     name: "",
//     email: "",
//     age: ""
// });

//   function handleValueChange(field, value){
//     setStudent(
//       {...student, [field]:value}
//     )
//   }

//   return(
//     <>
//       <StudentProfile student = {student} handleChange={handleValueChange} />
//     </>
//   )
// }

// export default App;


//  exercise 3 :
import { useState } from 'react';
import Profile from '../components/Profile'

function App(){
  const [profileData, setProfileData] = useState(
    {
      name :"",
      email:"",
      gender:"",
    }
  );

  function handleDataChange(field, value){
    setProfileData(
        (prev) => ({
          ...prev, 
          [field] : value
        })
    )
  }
  return(
    <>
        <Profile
        data={profileData}
        handleChange={handleDataChange}
        />
    </>
  )
}
export default App;