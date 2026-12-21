function StudentInfos({students}){

    return(
        <>
            { students.length > 0 ?
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Formation</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                            {
                                students.map(
                                    (student)=>(
                                        <tr key={student.id}>
                                            <td>{student.id}</td>
                                            <td>{student.name}</td>
                                            <td>{student.age}</td>
                                            <td>{student.formation}</td>
                                            <td>{student.status}</td>
                                        </tr>
                                    )
                                )
                            }
                            </tbody>
                        </table> : (
                            <h1>List of students is empty</h1>
                        )
                        }
            
        </>
    )
}
export default StudentInfos;


// table structure
{/* <table>
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Age</th>
      <th>Formation</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>Ahmed</td>
      <td>20</td>
      <td>Web Development</td>
      <td>Active</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Sara</td>
      <td>22</td>
      <td>Digital Design</td>
      <td>Active</td>
    </tr>
    <tr>
      <td>3</td>
      <td>Youssef</td>
      <td>19</td>
      <td>Web Development</td>
      <td>Inactive</td>
    </tr>
    <tr>
      <td>4</td>
      <td>Salma</td>
      <td>21</td>
      <td>Digital Design</td>
      <td>Active</td>
    </tr>
    <tr>
      <td>5</td>
      <td>Hamza</td>
      <td>23</td>
      <td>Networking</td>
      <td>Inactive</td>
    </tr>
  </tbody>
</table> */}
