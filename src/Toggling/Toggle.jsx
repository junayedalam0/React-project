import { useEffect, useState } from "react";



const ToggleBackground=()=>{
    const [isDark,setIsDark]=useState(false);

    useEffect(()=>{
        if(isDark){
            document.body.classList.add('dark-mode');
        }else{
            document.body.classList.remove('dark-mode');
        }
    },[isDark]);
    
    return(
        <div>
            <h2>simple theme toggle</h2>

            <label>
                <input type="checkbox"
                checked={isDark}
                onChange={(e)=>setIsDark(e.target.checked)} />
                Dark Mode
            </label>
        </div>
    )
}

const DerivedValueEffect=()=>{
    const[number,setNumber]=useState(0);
    const[doubled,setDoubled]=useState(0);

    useEffect(()=>{
        setDoubled(number*2);
    },[number]);
    
    return(
        <div>
            <h2>Derived Value with useEffect</h2>

            <input type="number"
            style={{backgroundColor: '#706a6a'}}
            value={number}
            onChange={(e)=>setNumber(e.target.value) || 0} />
            <p>number: {number}</p>
            <p>doubled: {doubled}</p>
        </div>
    )
}

const StopWatch=()=>{
    const [seconds,setSeconds]=useState(0);
    const [running,setRunning]=useState(false);

    useEffect(()=>{
        if(running==false) return;

        const id=setInterval(() => {
           setSeconds((prev)=>prev+1); 
        }, 1000);

        return () => {
            clearInterval(id);
        }
    },[running]);

    const handleStart=()=> setRunning(true);
    const handlePause=()=> setRunning(false);
    const handleReset=()=> {
        setRunning(false);
        setSeconds(0);
    }

    return(
        <div>
            <h2>timer</h2>
            <p>seconds: {seconds}</p>

            <button onClick={handleStart} disabled={running}>
                Start
            </button>

            <button onClick={handlePause} disabled={!running}>
                Pause
            </button>

            <button onClick={handleReset}>Reset</button>
        </div>
    )
}

// export default ToggleBackground
// export default DerivedValueEffect
export default StopWatch

