import { useState } from "react";

const SetTimeout = () => {
    const [count, setCount] = useState(0);

    const handleDelayedIncrease = () => {
        setTimeout(() => {
            setCount(prev => prev + 1);
        }, 3000);
    };

    return (
        <div className="flex flex-col items-center gap-4 mt-10">
            <h1 className="text-2xl font-bold">{count}</h1>

            <button 
                onClick={handleDelayedIncrease}
                className="rounded-lg bg-purple-600 px-5 py-2 text-white font-semibold hover:bg-purple-700 transition"
            >
                Delayed Increase
            </button>
        </div>
    );
};

export default SetTimeout;