import { useContext, useMemo } from "react";
import { TotalSum } from "../App";


const MathWorks=()=>{

    const {num1,num2}=useContext(TotalSum);

    const math =useMemo(()=>({
         sum : num1 + num2,
     product : num1 * num2,
     avg : (num1 + num2) / 2,
 biggest : Math.max(num1, num2),
     smallest : Math.min(num1, num2),



    }),[num1,num2]);

    return(
        <div className="boxes">

            <span className="box red">Sum: {math.sum}</span>
            <br />
            <span className="box blue">Product:{math.product}</span>
            <br />
            <span className="box green">Avg:{math.avg}</span>
            <br />
            <span className="box orange"> Biggest:{math.biggest}</span>
            <br />
            <span className="box purple">Smallest:{math.smallest}</span>

        </div>
    );


}

export default MathWorks;