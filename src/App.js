import React from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";
// import Header from "./components/Todo-List/Header";
// import Accordion from "./components/Accordion/Accordion";
import Tab from "./components/Tab/Tab";

function App() {
  return (
    <React.StrictMode>
      <div className="App">
        {/* <Header /> */}
        {/* <Accordion/> */}
        <Tab/>
        <ToastContainer/>
      </div>
    </React.StrictMode>
  );
}

export default App;
