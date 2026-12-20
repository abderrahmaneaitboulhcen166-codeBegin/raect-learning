// create a component called UserExplorer

import { useState, useEffect } from "react";

export default function UserExplorer(){
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(
        ()=>{
            async function loadUsers() {
            try{
                const res = await fetch('https://dummyjson.com/users');
                if(!res.ok){
                    throw new Error("failed to load users");
                }
                const data = await res.json();
                setUsers(data.users);
            } catch(err){
                setError(err.message)
            } finally {
                setLoading(false)
            }
                
            }
            loadUsers();
        },[]);

        if(loading) return(<p>Loading ...</p>)
        if(error) return(<p>Error : {error}</p>)

    return(
        <>
            {
                users.map(
                    (user) => (
                        <div key={user.id}>
                            <h3>First Name : {user.firstName}</h3>
                            <h3>Last Name : {user.lastName}</h3>
                            <p>Phone : {user.phone}</p>
                            <p>Address : {user.address.city}</p>

                        </div>
                    )
                )
            }
        </>
    )
}