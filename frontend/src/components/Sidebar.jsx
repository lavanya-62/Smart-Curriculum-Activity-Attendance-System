import { Link } from "react-router-dom";

function Sidebar() {

const role =
localStorage.getItem("role");

const menuStyle = {
display: "block",
padding: "12px 18px",
marginBottom: "10px",
textDecoration: "none",
color: "white",
fontSize: "17px",
fontWeight: "500",
borderRadius: "8px",
transition: "0.3s"
};

return (

<div
style={{
width: "250px",
height: "100vh",
background: "linear-gradient(180deg,#1565c0,#0d47a1)",
padding: "25px",
boxSizing: "border-box",
position: "fixed",
left: 0,
top: 0,
boxShadow: "3px 0 10px rgba(0,0,0,0.2)"
}}
>

<h2
style={{
color: "white",
textAlign: "center",
marginBottom: "40px",
fontSize: "28px"
}}
>
🎓 Smart Curriculum
</h2>

<Link
to="/dashboard"
style={menuStyle}
>
🏠 Dashboard
</Link>

<Link
to="/attendance"
style={menuStyle}
>
📅 Attendance
</Link>

<Link
to="/activities"
style={menuStyle}
>
🏆 Activities
</Link>

<Link
to="/certificates"
style={menuStyle}
>
📜 Certificates
</Link>

<Link
to="/profile"
style={menuStyle}
>
👤 Profile
</Link>

<Link
to="/settings"
style={menuStyle}
>
⚙ Settings
</Link>

{
role==="admin" && (

<Link
to="/admin"
style={menuStyle}
>
👨‍💼 Admin
</Link>

)
}

<div
style={{
position:"absolute",
bottom:"30px",
left:"25px",
right:"25px"
}}
>

<Link
to="/"
style={{
...menuStyle,
background:"#ef5350",
textAlign:"center"
}}
>
🚪 Logout
</Link>

</div>

</div>

);

}

export default Sidebar;
