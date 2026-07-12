import { useState } from "react";

function Profile() {

const [editing, setEditing] = useState(false);

const [profile, setProfile] = useState({
name: "Lavanya",
email: "lavanya@gmail.com",
department: "CSBS",
year: "3rd Year",
phone: "9876543210"
});

const handleChange = (e) => {

setProfile({
...profile,
[e.target.name]: e.target.value
});

};

const updateProfile = () => {

alert("Profile Updated Successfully");

setEditing(false);

};

return (

<div
style={{
background:"#f4f7fc",
minHeight:"100vh",
padding:"30px"
}}
>

<h1
style={{
color:"#1565c0",
marginBottom:"25px"
}}
>
👤 Student Profile
</h1>

<div
style={{
background:"white",
padding:"30px",
borderRadius:"15px",
boxShadow:"0 4px 15px rgba(0,0,0,0.15)",
maxWidth:"700px"
}}
>

<div
style={{
textAlign:"center",
marginBottom:"30px"
}}
>

<div
style={{
width:"120px",
height:"120px",
borderRadius:"50%",
background:"#1565c0",
display:"flex",
alignItems:"center",
justifyContent:"center",
fontSize:"55px",
color:"white",
margin:"auto"
}}
>
👤
</div>

<h2>{profile.name}</h2>

<p style={{color:"gray"}}>
Computer Science & Business Systems
</p>

</div>

<label><b>Name</b></label>

<input
name="name"
value={profile.name}
disabled={!editing}
onChange={handleChange}
style={inputStyle}
/>

<label><b>Email</b></label>

<input
name="email"
value={profile.email}
disabled={!editing}
onChange={handleChange}
style={inputStyle}
/>

<label><b>Department</b></label>

<input
name="department"
value={profile.department}
disabled={!editing}
onChange={handleChange}
style={inputStyle}
/>

<label><b>Year</b></label>

<input
name="year"
value={profile.year}
disabled={!editing}
onChange={handleChange}
style={inputStyle}
/>

<label><b>Phone Number</b></label>

<input
name="phone"
value={profile.phone}
disabled={!editing}
onChange={handleChange}
style={inputStyle}
/>

<br/><br/>

{!editing && (

<button
onClick={() => setEditing(true)}
style={editBtn}
>
✏ Edit Profile
</button>

)}

{editing && (

<div>

<button
onClick={updateProfile}
style={updateBtn}
>
💾 Update Profile
</button>

<button
onClick={() => setEditing(false)}
style={cancelBtn}
>
❌ Cancel
</button>

</div>

)}

</div>

</div>

);

}

const inputStyle = {

width:"100%",
padding:"12px",
marginTop:"8px",
marginBottom:"20px",
borderRadius:"8px",
border:"1px solid #ccc",
fontSize:"15px"

};

const editBtn = {

background:"#4caf50",
color:"white",
padding:"12px 25px",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontSize:"16px",
fontWeight:"bold"

};

const updateBtn = {

background:"#1565c0",
color:"white",
padding:"12px 25px",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontSize:"16px",
fontWeight:"bold",
marginRight:"15px"

};

const cancelBtn = {

background:"#e53935",
color:"white",
padding:"12px 25px",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontSize:"16px",
fontWeight:"bold"

};

export default Profile;