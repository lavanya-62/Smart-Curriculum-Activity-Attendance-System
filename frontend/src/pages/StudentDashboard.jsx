import { useEffect, useState } from "react";
import axios from "axios";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
}
from "chart.js";

import {
Bar
}
from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function StudentDashboard() {

const [students,setStudents]=
useState(0);

const [activities,setActivities]=
useState(0);

const [certificates,setCertificates]=
useState(0);

const [present,setPresent]=
useState(0);

const [absent,setAbsent]=
useState(0);

useEffect(()=>{

loadDashboard();

},[]);

const loadDashboard=
async()=>{

try{

const s=
await axios.get(
"http://localhost:5000/students"
);

const a=
await axios.get(
"http://localhost:5000/attendance"
);

const act=
await axios.get(
"http://localhost:5000/activities"
);

const c=
await axios.get(
"http://localhost:5000/certificates"
);

setStudents(
s.data.length
);

setActivities(
act.data.length
);

setCertificates(
c.data.length
);

const total=
a.data.length;

const presentCount=
a.data.filter(
x=>
x.status==="Present"
).length;

const absentCount=
a.data.filter(
x=>
x.status==="Absent"
).length;

setPresent(
total
?

Math.round(
(presentCount/total)*100
)

:0
);

setAbsent(
total
?

Math.round(
(absentCount/total)*100
)

:0
);

}

catch(err){

console.log(err);

}

};

const chartData={

labels:[

"Students",

"Present",

"Absent",

"Activities",

"Certificates"

],

datasets:[{

label:
"Dashboard Analytics",

data:[

students,

present,

absent,

activities,

certificates

],

backgroundColor:[

"#1976d2",

"#4caf50",

"#e53935",

"#ff9800",

"#9c27b0"

]

}]

};

const card={

padding:"25px",

borderRadius:"10px",

color:"white",

textAlign:"center"

};

return(

<div
style={{
padding:"25px",
background:"#f8fafa",
minHeight:"100vh"
}}
>

<h1
style={{
textAlign:"center"
}}
>
Smart Curriculum Dashboard
</h1>


<div
style={{

display:"grid",


gridTemplateColumns:

"repeat(auto-fit,minmax(300px,1fr))",


gap:"20px",

marginTop:"20px"

}}
>

<div
style={{
...card,
background:"#1976d2"
}}
>

<h2>
Students
</h2>

<h1>
{students}
</h1>

</div>

<div
style={{
...card,
background:"#4caf50"
}}
>

<h2>
Present %
</h2>

<h1>
{present}%
</h1>

</div>

<div
style={{
...card,
background:"#e53935"
}}
>

<h2>
Absent %
</h2>

<h1>
{absent}%
</h1>

</div>

<div
style={{
...card,
background:"#ff9800"
}}
>

<h2>
Activities
</h2>

<h1>
{activities}
</h1>

</div>

<div
style={{
...card,
background:"#9c27b0",
gridColumn:
"1 / -1 "
}}
>

<h2>
Certificates
</h2>

<h1>
{certificates}
</h1>

</div>

</div>


<div
style={{
marginTop:"30px"
}}
>


<h2>
Dashboard Analytics
</h2>

<div
style={{
background:"white",
padding:"20px",
borderRadius:"10px"
}}
>

<div
style={{
background:"white",
padding:"20px",
borderRadius:"12px",
boxShadow:"0 3px 10px rgba(0,0,0,0.1)"
}}
>

<Bar
data={chartData}
/>

</div>

</div>


</div>

</div>


);

}

export default StudentDashboard;