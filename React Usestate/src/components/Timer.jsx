 
import { useState } from "react";

const Timer = () => {
const [seconds, setSeconds] = useState(0);
const [id, setId] = useState(null);
const start = () => {
    const timerId = setInterval(() => {

    }, 1000);

    setId(timerId);
}
return (
    <div className="flex flex-col items-center gap-4 mt-10">
        <h1 className="text-2xl font-bold">{seconds}</h1>   
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={start}>
            Start
        </button>
    </div>
)
};

export default Timer;