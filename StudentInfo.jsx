// import { useEffect, useState } from "react";

// function StudentInfo() {

//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = `Clicks: ${count}`;
//   }, [count]);

//   const increase = () => {
//     setCount((c) => c + 1);
//   }

//   return (
//     <div style={{ padding: "16px" }}>
//       <h2>Title Counter</h2>
//       <p>Count: {count}</p>
//       <button onClick={increase}>increase</button>
//     </div>
//   );
// }
// export default StudentInfo;
// import { useEffect, useState } from "react";
// import "../App.css";

// function SimpleThemeToggle() {

//   const [isDark, setIsDark] = useState(false);

//   useEffect(() => {
//     if (isDark) {
//       document.body.classList.add("dark-mode");
//     } else {
//       document.body.classList.remove("dark-mode");
//     }
//   }, [isDark]);

//   return (
//     <div style={{ padding: "16px" }}>
//       <h2>Simple Theme Toggle</h2>
//       <label>
//         <input
//           type="checkbox"
//           checked={isDark}
//           onChange={(event) => setIsDark(event.target.checked)}
//         />
//         Dark mode
//       </label>
//     </div>
//   );
// }

// export default SimpleThemeToggle;

// import { useEffect, useState } from "react";

// function DerivedValueEffect() {
//   const [number, setNumber] = useState(0);
//   const [doubled, setDoubled] = useState(0);
  
//   useEffect(() => {
//     setDoubled(number * 2);
//   }, [number]);

//   const changeInput = (e) => {
//      setNumber(e.target.value);
//   }

//   return (
//     <div style={{ padding: "16px" }}>
//       <h2>Derived Value with useEffect</h2>
//       <input
//         type="number"
//         value={number}
//         onChange={(e) => changeInput(e)}
//       />
//       <p>Number: {number}</p>
//       <p>Doubled: {doubled}</p>
//     </div>
//   );
// }
// export default DerivedValueEffect;

import { useEffect, useState } from "react";

function TimerWithPause() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (running == false) return;

    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(id);
    };
    
  }, [running]);

  const handleStart = () => setRunning(true);
  const handlePause = () => setRunning(false);
  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div style={{ padding: "16px" }}>
      <h2>Timer</h2>
      <p>Seconds: {seconds}</p>
      <button onClick={handleStart} disabled={running}>
        Start
      </button>
      <button onClick={handlePause} disabled={!running}>
        Pause
      </button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default TimerWithPause;
