import { useEffect } from "react";
import { useState } from "react";

const ProductList=()=>{

    const products=[
        {id:1,name:"television",price:10000},
        {id:2,name:"smartphone",price:8000},
        {id:3,name:"headphones",price:350},
    ];

    return(
        <div style={{padding:'20px',fontFamily:'Arial'}}>
            <h1>Product List</h1>

            <ul style={{listStyle:'none',padding:0}}>
                {products.map((product)=>(
                    <li
                    key={product.id} 
                    style={{
                        marginBottom:'10px',
                        padding:'10px',
                        border:'1px solid cyan',
                        borderRadius:'5px',
                    }}>
                        <strong>{product.name}-${product.price}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const Merchandise=()=>{
    const [price,setPrice]=useState(0);
    const [quantity,setQuantity]=useState(0);
    const [total,setTotal]=useState(0);
    const [hasShownHigh,setHasShownHigh]=useState(false);

    useEffect(()=>{
        setTotal(price*quantity);
    },[price,quantity]);

    useEffect(()=>{
        if(total>1000 && !hasShownHigh){
            console.log('Total is high');
            setHasShownHigh(true);
        }
    },[total,hasShownHigh]);

    return(
        <div>
            <div>
                <label>
                    Price: {''}
                    <input type="number"
                    value={price}
                    onChange={(e)=>setPrice(e.target.value)} />
                </label>
            </div>

            <div>
                <label>
                    Quantity:{''}
                    <input type="number"
                    value={quantity}
                    onChange={(e)=>setQuantity(e.target.value)} />
                </label>
            </div>
            <div>
                <p>Price:{price}</p>
                <p>Quantity:{quantity}</p>
                <p>Total:{total}</p>
            </div>
        </div>
    )
}

// export default ProductList;
export default Merchandise;