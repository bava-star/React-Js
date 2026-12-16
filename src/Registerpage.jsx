import React, {useState} from 'react';
import List from './List';
import style from "./style";

function Registerpage() {
    const [page,setPage]=useState('register');
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [loginEmail,setLoginEmail]=useState("");
    const [loginPassword,setLoginPassword]=useState("");
    const [loggedUser,setLoggedUser]=useState("");

    const register =()=>{
        if(name ===""||email ===""||password ===""){
            alert("Please fill all the fields");
        return;
        }
    const user = {
        name:name,
        email:email,
        password:password,
        };
        localStorage.setItem("user",JSON.stringify(user));
        alert(" User registered successfully ");

        setName("");
        setEmail("");
        setPassword("");

        setPage("login");
    };
    const login= () =>{
        const storedData = localStorage.getItem("user");
        if(storedData===null){
            alert("No user found. Please register first.");
            setPage("register");
            return;
            
        }
        const user = JSON.parse(storedData);

        if(
            loginEmail ===user.email&&
            loginPassword=== user.password
        )
     {
    
        alert("Login successfull");
        setLoggedUser(user);
        setPage("list");
    }else{
        alert("Invalid Email or password");
    }
};
if (page==="register"){
    return(
        <div style={style.page}>
        <div style={style.container}>
            <h2>Register</h2>
            <input type="text" placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)}/>
            <br /><br />
            <input type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <br /><br />
            <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <br /><br />
            <button onClick={register}>Register</button>
            <br /><br />
            <p style={{color:"white"}}>Already have an account? </p>
            <button onClick={()=>setPage("login")}>Go to Login</button>
        </div>
        </div>

    );
}
if(page==="login"){
    return(
        <div style={style.page}>
        <div style={style.container}>
            <h1>Login</h1>
            <input type="email" placeholder='Email' value={loginEmail} onChange={(e)=>setLoginEmail(e.target.value)}/>
            <br /><br />
            <input type="password" placeholder='Password' value={loginPassword} onChange={(e)=>setLoginPassword(e.target.value)}/>
            <br /><br />
            <button onClick={login}>Login</button>
            <br /><br />
            <button onClick={()=>setPage("register")}>New User? Register here</button>
        </div>
        </div>
    );
}
if (page === "list") {
    return <List user={loggedUser} />;
  }

  return null;
}
    

export default Registerpage;