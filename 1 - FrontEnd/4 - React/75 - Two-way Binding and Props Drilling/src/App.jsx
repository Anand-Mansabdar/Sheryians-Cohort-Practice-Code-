import { useState } from "react";
import Create from "./components/Create";
import Read from "./components/Read";

const App = () => {
  // Javascript code

  const [users, setUsers] = useState([
    { name: "Anand", age: 20 },
    { name: "Atharva", age: 22 },
    { name: "Virat", age: 36 },
  ]);
  

  const changeHandler = (e) => {
    // console.log(e.target.value);
    setFullName(e.target.value);
  };
  // console.log(fullName);

  
  return (
    <div>
      <Create/>
      <Read users={users} setUsers={setUsers}/>
    </div>
  );
};

export default App;
