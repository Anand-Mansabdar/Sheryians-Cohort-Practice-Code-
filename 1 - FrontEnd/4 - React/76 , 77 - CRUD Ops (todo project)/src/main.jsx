import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ToastContainer } from "react-toastify";
import Wrapper from "./Wrapper.jsx";
createRoot(document.getElementById("root")).render(
  // <>
  //   <App />
  //   <ToastContainer position="top-center"/>
  // </>
  // <Wrapper info="hello"/> // Sending info as props

  <Wrapper> 
    <App />
    <ToastContainer position="top-center"/>
  </Wrapper>
);
