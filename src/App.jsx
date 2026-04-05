import { createContext, useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import ProductList from "./SocialCard/ProductList";
import StudentInfo from "./SocialCard/StudentInfo";
import ProfileCard from "./SocialCard/ProfileCard";
import "./App.css";
import SocialCard from "./SocialCard/SocialCard";
import Toggle from "./Toggling/Toggle";
import Checking from "./StopWatch/Checking";
import SetTodo from "./ToDoList/SetToDo";
import ThemeChange from "./Toggling/ThemeChange";
import MathWorks from "./Math/MathWorks";
import InputBox from "./Math/InputBox";
import EmailRegistrationForm from "./Forms/EmailRegistration";
import TrafficLight from "./Toggling/TrafficLight";

// function FruitList() {
//   const [fruits, setFruits] = useState([]);
//   const [newFruits, setNewFruits] = useState("");

//   const addFruit = () => {
//     if (newFruits.trim() != "") {
//       setFruits([...fruits, newFruits]);
//       setNewFruits("");
//     }
//   };

//   return (
//     <>
//       <div>
//         <h1>Fruit List</h1>
//         <input
//           type="text"
//           value={newFruits}
//           onChange={(e) => setNewFruits(e.target.value)}
//           placeholder="Fruits Name"
//           style={{
//             padding: "10px",
//           }}
//         />
//         <button onClick={addFruit}>Add Fruit</button>
//         <br />

//         <ul>
//           {fruits.map((fruit, index) => (
//             <li key={index}>{fruit}</li>
//           ))}
//         </ul>
//       </div>
//     </>
//   );
// }
export const ThemeContext=createContext();
export let TotalSum=createContext();

function App() {

  const [isDark,setIsDark]=useState(false);

  const [num1,setNum1]=useState(null);
  const [num2,setNum2]=useState(null);
  
  // const [count1, setCount1] = useState(0);
  // const [count2, setCount2] = useState(0);

  // const [loggedIn, setLoggedIn] = useState(false);

  // const [showStudents, setShowStudents] = useState(true);

  // const name = "Junayed Alam";
  // const age = 26;
  // const job = "Physicist";

  // const studentFunction = () => {
  //   setShowStudents(!showStudents);
  // };

  // const increase1 = () => {
  //   setCount1((cnt) => cnt + 1);
  // };
  // const increase2 = () => {
  //   setCount2((cnt) => cnt + 1);
  // };

  // const reset = () => {
  //   setCount1(0);
  //   setCount2(0);
  // };

  // const showLoggedIn=()=>{
  //   setLoggedIn(!loggedIn);
  // }

  // const studentProfiles = [
  //   { name: "Junayed", role: "Researcher" },
  //   { name: "Arabi", role: "Web Developer" },
  //   { name: "Rabbi", role: "Web Designer" },
  // ];
  // const [students, setStudents] = useState([]);
  // const [studentName, setStudentName] = useState('');

  // const addStudent=()=>{
  //   if(studentName.trim()){
  //     const newStudent={
  //       id: students.length+1,
  //       name: studentName,
  //       role:'student',
  //       bio:'New to React'
  //     };
  //     setStudents([...students,newStudent]);
  //     setStudentName('');
  //   }
  // }

  return (
    <>
    <ThemeContext.Provider value={{isDark,setIsDark}}>
      <ThemeChange />
    </ThemeContext.Provider>

     <TotalSum.Provider value={{num1,setNum1,num2,setNum2}}>
      <InputBox />
      <MathWorks />
      
     </TotalSum.Provider>

     <EmailRegistrationForm />
     <TrafficLight />


    {/* <SocialCard />; */}
    {/* <Toggle />
    
    <Checking />
    <ProductList /> */}
    {/* <SetTodo /> */}
      {/* <div style={{padding: '20px'}}>
      <h1>Student List</h1>
      <div style={{marginBottom: '20px'}}>
        <input type="text"
        value={studentName}
        onChange={(e)=>setStudentName(e.target.value)}
        placeholder="Enter Student Name"
        style={{padding:'8px', marginRight:'10px'}} />

        <button onClick={addStudent}>Add Student</button>
      </div>
      <div style={{display:'flex',gap:'20px',flexWrap:'wrap'}}>
        {students.map(student=>
          (<ProfileCard key={student.id}{...student}/>)

        )}
      </div>
    </div> */}
      {/* <div>
        <ProductList />
      </div> */}

      {/* <div style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "8px",
        width: "300px",
        margin: "20px auto",
        textAlign: "center"

      }}>
        <h2>Name: {name}</h2>
        <h3>Age: {age}</h3>
        <h3>Job: {job}</h3>
      </div> */}

      {/* <button onClick={studentFunction}>
        {showStudents ? "Hide" : "Show"}
      </button> */}

      {/* {showStudents &&
        studentProfiles.map((student) => (
          <StudentInfo name={student.name} role={student.role} />
        ))} */}

      {/* <div
        style={{
          padding: "20px",

          display: "flex",
          gap: "15px",
        }}
      >
        <h1>{count1}</h1>

        <button onClick={increase1}>Click to increase</button>
      </div>

      <div
        style={{
          padding: "20px",

          display: "flex",
          gap: "15px",
        }}
      >
        <h1>{count2}</h1>

        <button onClick={increase2}>Click to increase</button>
      </div>
      <h1>Total: {count1 + count2}</h1>

      <button onClick={reset}>Reset</button><br />

      <button onClick={showLoggedIn}>
        {loggedIn ? 'logout':'login'}
      </button>
      <p>  {loggedIn ? 'Welcome Back!':'Please login first!'}</p><br /><br />

    <FruitList /> */}
    </>
  );
}

export default App;
