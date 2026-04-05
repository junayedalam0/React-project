import { useContext } from "react";
import { ThemeContext } from "../App";


const ThemeChange=()=>{
const {isDark,setIsDark}=useContext(ThemeContext);

return(
    <div style={{
        background: isDark ? '#000': '#fff',
        color: isDark ? '#fff':'#000',
    }}>

        <button onClick={()=>setIsDark(!isDark)}>Theme Change</button>

        <h1>Hello World</h1>

    </div>
)
}

export default ThemeChange;