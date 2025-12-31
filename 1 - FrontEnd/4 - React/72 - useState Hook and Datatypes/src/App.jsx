import { useState } from "react";

const App = () => {

  let n = 10;
  let s = "Hello World";
  let b = false;
  let arr = [1, 2, 3, 4, 5, <h5>Passing html element in an array</h5>]
  let a = null;
  let c = undefined;
  let obj = {
    name: "John",
    age: 30,
    city: "New York"
  }

  const profiles = [{
    name : "Anand",
    age : 20,
    city :"Hyderabad"
  }, {
    name : "Ravi",
    age : 25,
    city :"Bangalore"
  }, { 
    name : "Ankur",
    age : 30,
    city : "Bhopal"
  }];

  const individualProfile = profiles.map((profile, index) => {
    return (
      <li key={index}>
      <span>Name : {profile.name}</span> |
      <span> Age : {profile.age}</span>
    </li>
    )
    // console.log(profile.name, profile.age, profile.city)
  })

  // Use state to manage the state of the component
  // let userName = "sarthak";
  const [userName, setUserName] = useState("Sarthak");
  // userName is readonly variable and cannot be changed directly
  // setUserName is a function that will change the value of userName

  const changeHandler = () => {
    setUserName("Anand");
    // userName = "Anand";
  }
  console.log(userName)

  return (
    <>
      <h1>Datatypes</h1>
      <h2>Number : {n}</h2>
      <h2>String : {s}</h2>
      <h2>Boolean : {b}</h2>
      {/* // Boolean values are'nt displayed on the browser in JSX and so are null and undefined*/}
      <h2>Array : {arr}</h2>
      { /* Arrays will be displayed in concatenated form i.e, without the commas and spaces */}
      <h2>Null : {a}</h2>
      <h2>Undefined : {c}</h2>
      {/* <h2>Object : {obj}</h2>  */}
      {/* Showing objects directly in the browser will give us an error as objects directly cannot be rendered in the browser.. Instead we can do the following */}

      <h2>Object : {obj.name} | {obj.age} | {obj.city}</h2>


      <h1>Rendering JSON : </h1>
      <ol>{individualProfile}</ol>

      <h2>Username : </h2>
      <h2>{userName}</h2>
      <button onClick={changeHandler}>Change name</button>
    </>
  )
}

export default App