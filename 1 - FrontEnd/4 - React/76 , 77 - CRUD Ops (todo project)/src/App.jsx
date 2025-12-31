import React, { useState } from "react";
import Create from "./components/Create";
import Read from "./components/Read";

const App = () => {
  // const [todos, setTodos] = useState([]);

  return (
    <div className="min-h-screen bg-pink-100 flex items-start justify-center p-10">
      <div className="flex flex-col lg:flex-row gap-10 w-full max-w-7xl">
        <Create />
        <Read />
      </div>
    </div>
  );
};

export default App;
