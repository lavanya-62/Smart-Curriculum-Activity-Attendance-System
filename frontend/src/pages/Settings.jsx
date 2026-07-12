import { useState } from "react";

function Settings(){

const[
name,
setName
]=useState("Admin");

const[
password,
setPassword
]=useState("");

const saveSettings=()=>{

alert(
"Settings Updated"
);

};

return(

<div
style={{
background:"#f4f7fc",
minHeight:"100vh",
padding:"25px"
}}
>

<h1
style={{
color:"#1565c0",
fontSize:"32px",
marginBottom:"25px"
}}
>
⚙ Settings
</h1>

<div
style={{
background:"white",
padding:"30px",
borderRadius:"12px",
boxShadow:"0 3px 12px rgba(0,0,0,0.12)",
maxWidth:"600px"
}}
>




<label>
Profile Name
</label>

<br/>

<input
value={name}

style={{
width:"100%",
padding:"10px",
borderRadius:"8px",
border:"1px solid #ccc",
marginTop:"5px"
}}

onChange={(e)=>
setName(
e.target.value
)}
/>

<br/><br/>

<label>
Change Password
</label>

<br/>

<input

type="password"

style={{
width:"100%",
padding:"10px",
borderRadius:"8px",
border:"1px solid #ccc",
marginTop:"5px"
}}


value={
password
}

onChange={
(e)=>

setPassword(
e.target.value
)

}

/>

<br/><br/>

<button
onClick={saveSettings}
style={{
background:"#1565c0",
color:"white",
padding:"12px 25px",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"bold",
fontSize:"16px"
}}

>


Save Settings

</button>

<br/><br/>

<hr/>

<h3
style={{
color:"#1565c0"
}}
>
📘 Project Information
</h3>

<p>
<b>Project :</b> Smart Curriculum Activity & Attendance App
</p>

<p>
<b>Frontend :</b> React + Vite
</p>

<p>
<b>Backend :</b> Node.js + Express
</p>

<p>
<b>Database :</b> MySQL
</p>


</div>
</div>

);

}

export default Settings;
