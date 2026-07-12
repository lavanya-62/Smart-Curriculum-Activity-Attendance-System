import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

const navigate =
useNavigate();

const [email,
setEmail] =
useState("");

const [password,
setPassword] =
useState("");

const handleLogin =
(e)=>{

e.preventDefault();

if(
email==="admin@gmail.com"
&&
password==="1234"
){

navigate("/admin");
localStorage.setItem(
"role",
"admin"
);

navigate(
"/admin"
);

}

else if(

email==="student@gmail.com"

&&

password==="1234"

){

navigate("/dashboard");
localStorage.setItem(
"role",
"student"
);

navigate(
"/dashboard"
);

}

else{

alert(
"Invalid Email or Password"
);

}

};

return(

<div
style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
background:"linear-gradient(135deg,#1565c0,#42a5f5)"
}}
>

<div
style={{
background:"white",
padding:"40px",
borderRadius:"15px",
boxShadow:"0 5px 20px rgba(0,0,0,0.2)",
width:"380px",
textAlign:"center"
}}
>

<h1
style={{
color:"#1565c0",
marginBottom:"10px"
}}
>
🎓 Smart Curriculum
</h1>

<p
style={{
color:"gray",
marginBottom:"30px"
}}
>
Activity & Attendance App
</p>



<form
onSubmit={
handleLogin
}
>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{
width:"100%",
padding:"12px",
borderRadius:"8px",
border:"1px solid #ccc",
marginBottom:"20px",
fontSize:"16px"
}}
/>


<br/>
<br/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{
width:"100%",
padding:"12px",
borderRadius:"8px",
border:"1px solid #ccc",
marginBottom:"20px",
fontSize:"16px"
}}
/>

<button
type="submit"
style={{
width:"100%",
padding:"12px",
background:"#1565c0",
color:"white",
border:"none",
borderRadius:"8px",
fontSize:"16px",
fontWeight:"bold",
cursor:"pointer"
}}

>

Login </button>

<br/>
<br/>


</form>

</div>

</div>

);

}

export default Login;