import { useRef, useState } from "react"

let EmailRegistrationForm=()=>{
const emailRef=useRef();
const passwordRef=useRef();
const [error,setError]=useState(null);

const handleSubmit=(e)=>{
    e.preventDefault();

    const email=emailRef.current.value;
    const password=passwordRef.current.value;

    if(!email){
        setError('Email Required!');
        emailRef.current.focus();
        return;
    }

    if(password.length<6){
        setError('Password too short!');
        passwordRef.current.focus();
        return;
    }

    if (!email && !password){
        setError('Both Fields Are Required!');
        return;
    }

    setError('');
    alert('Login Success!');
}
    return (
        <div>
            <form onSubmit={handleSubmit}>

                <h2>Gmail Login</h2>

                {error && <p style={{color: 'red'}}>{error}</p>}

                <input type="email"
                ref={emailRef}
                placeholder="Email" />
                <input type="password"
                ref={passwordRef}
                placeholder="Password" />

                <button type="submit">Sign Up</button>

            </form>
        </div>
    )
}

export default EmailRegistrationForm