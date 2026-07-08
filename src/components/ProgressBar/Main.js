import React, {useState} from "react";
import ProgressBar from "./ProgressBar";
import Controls
 from "./Controls";
import "./style.css";

const Main = () => {
    const [progress, setProgress] = useState(0);

    const increaseProgress = () => {
        setProgress((prev) => Math.min(prev + 10,100));
    };

    const decreaseProgress = () => {
        setProgress((prev) => Math.max(prev - 10, 0));
    };

    return(
        <div className="container">
            <h1>Progress Bar</h1>
            <ProgressBar progress={progress}/>

            <Controls progress={progress} onIncrease={increaseProgress} onDecrease={decreaseProgress}/>
        </div>
    )
};

export default Main;