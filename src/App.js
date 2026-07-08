import React from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";
// import Header from "./components/Todo-List/Header";
// import Accordion from "./components/Accordion/Accordion";
// import Tab from "./components/Tab/Tab";
// import ChipInput from "./components/Chip/ChipInput";
// import Main from "./components/ProgressBar/Main";
import OTPInput from "./components/OTPInput/OTPInput";

function App() {
  return (
    <React.StrictMode>
      <div className="App">
        {/* <Header /> */}
        {/* <Accordion/> */}
        {/* <Tab/> */}
        {/* <ChipInput/> */}
        {/* <Main /> */}
        <OTPInput/>
        <ToastContainer />
      </div>
    </React.StrictMode>
  );
}

export default App;
