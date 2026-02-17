import { useEffect, useState } from 'react'
import './App.css'


function App() {

  const [search , setSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [loading , setLoading] =  useState(true);
  const [error , setError] = useState(null)

  useEffect(()=>{
    async function fetchUsers(){
      try{
        setError(null);
        setLoading(true);

        const result = await fetch('https://jsonplaceholder.typicode.com/users');

        if(!result.ok){
          throw new Error("Failed to fetch users");
        }

        const data = await result.json();
        setUsers(data);
        

      }
      catch (err){
        setError(err.message);
      }
      finally{
        setLoading(false);
      }
    }

    fetchUsers();
    
  } , [])

 const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase())
);
 

  return (
    <>
      {loading && <h2>🔁 Loading ... </h2> }

      <input type="text" value={search}  placeholder='search by name ...'
      onChange={(e)=>{
        setSearch(e.target.value)
      }}
      style={{ padding: 8, marginBottom: 15, width: "250px" }}/>
      <h1>Users</h1>

      

      { error && <p style={{ color:"red"}}>Error : {error} </p> }

      { !error && !loading && (
        <ul>
          {filteredUsers.map((user) =>(
            <li key={user.id}>
              <strong>{user.name}</strong> -  {user.email}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
