import {
BrowserRouter,
Routes,
Route,
useLocation
}

from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Login from "./pages/login";

import StudentDashboard from "./pages/StudentDashboard";

import Attendance from "./pages/Attendance";

import Activities from "./pages/Activities";

import Certificates from "./pages/Certificates";

import Profile from "./pages/Profile";

import Admin from "./pages/Admin";

import Settings from "./pages/Settings";


function Layout() {

const location =
useLocation();

const showSidebar =
location.pathname !== "/";

return (

<div
style={{
display:"flex",
minHeight:"100vh",
background:"#f4f7fc"
}}
>

{showSidebar &&
<Sidebar />
}

<div
style={{
flex:1,
marginLeft:"250px",
padding:"20px",
overflowX:"auto"
}}
>

<Routes>

<Route
path="/"
element={<Login />}
/>

<Route
path="/dashboard"
element={
<StudentDashboard/>
}
/>

<Route
path="/attendance"
element={
<Attendance/>
}
/>

<Route
path="/activities"
element={
<Activities/>
}
/>

<Route
path="/certificates"
element={
<Certificates/>
}
/>

<Route
path="/profile"
element={
<Profile/>
}
/>

<Route
path="/admin"
element={
<Admin/>
}
/>

<Route
path="/settings"
element={<Settings/>}
/>


</Routes>

</div>

</div>

);

}

function App(){

return(

<BrowserRouter>

<Layout/>

</BrowserRouter>

);

}

export default App;