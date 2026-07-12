 import { useEffect,useState } from "react";
import axios from "axios";

function Activities(){

const[
activities,
setActivities
]=useState([]);

const[
studentId,
setStudentId
]=useState("");

const[
activityName,
setActivityName
]=useState("");

const[
activityType,
setActivityType
]=useState("");

const[
points,
setPoints
]=useState("");

const[
editId,
setEditId
]=useState(null);

const[
search,
setSearch
]=useState("");


useEffect(()=>{

loadActivities();

},[]);

const loadActivities=
async()=>{

const res=
await axios.get(
"http://localhost:5000/activities"
);

setActivities(
res.data
);

};

const saveActivity=
async()=>{

try{

const data={

student_id:
studentId,

activity_name:
activityName,

activity_type:
activityType,

points:
Number(points)

};

if(editId){

await axios.put(

`http://localhost:5000/activities/${editId}`,

data

);

alert(
"Activity Updated"
);

}

else{

await axios.post(

"http://localhost:5000/activities",

data

);

alert(
"Activity Added"
);

}

setStudentId("");

setActivityName("");

setActivityType("");

setPoints("");

setEditId(null);

loadActivities();

}

catch(err){

console.log(err);

alert(
"Upload Failed"
);

}

};


const editActivity=
(item)=>{

setEditId(
item.activity_id
);

setStudentId(
item.student_id
);

setActivityName(
item.activity_name
);

setActivityType(
item.activity_type
);

setPoints(
item.points
);

};

const deleteActivity=
async(id)=>{

await axios.delete(

`http://localhost:5000/activities/${id}`

);

alert(
"Deleted"
);

loadActivities();

};

return(

<div
style={{
background:"#f4f7fc",
minHeight:"100vh"
}}
>

<h1
style={{
color:"#1565c0",
marginBottom:"25px",
fontSize:"32px"
}}
>
🏆 Activities Management
</h1>


<h1>
Activities
</h1>

<div
style={{
background:"white",
padding:"25px",
borderRadius:"12px",
boxShadow:"0 3px 12px rgba(0,0,0,0.12)",
marginBottom:"25px"
}}
>


<input
placeholder="Student ID"
value={studentId}
onChange={(e)=>
setStudentId(
e.target.value
)}
/>

<br/><br/>

<input
placeholder="Activity Name"
value={activityName}
onChange={(e)=>
setActivityName(
e.target.value
)}
/>

<br/><br/>

<input
placeholder="Activity Type"
value={activityType}
onChange={(e)=>
setActivityType(
e.target.value
)}
/>

<br/><br/>

<input
placeholder="Points"
value={points}
onChange={(e)=>
setPoints(
e.target.value
)}
/>

<br/><br/>

<button
onClick={saveActivity}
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


{

editId

?

"Update"

:

"Add"

}

Activity

</button>

<br/><br/>

</div>

<input

placeholder=
"🔍 Search Activity"

style={{
width:"300px",
padding:"10px",
borderRadius:"8px",
border:"1px solid #ccc",
marginBottom:"20px"
}}


value={
search
}

onChange={
(e)=>

setSearch(
e.target.value
)

}

/>

<br/>
<br/>

<table
style={{
width:"100%",
background:"white",
borderCollapse:"collapse",
boxShadow:"0 3px 12px rgba(0,0,0,0.12)"
}}
>



<thead>

<tr>

<th>Student</th>

<th>Activity</th>

<th>Type</th>

<th>Points</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{


    activities

.filter(
(item)=>

item.activity_name

.toLowerCase()

.includes(

search

.toLowerCase()

)

)

.map(

(item)=>(

<tr
key={
item.activity_id
}
>

<td>
{
item.student_id
}
</td>

<td>
{
item.activity_name
}
</td>

<td>
{
item.activity_type
}
</td>

<td>
{
item.points
}
</td>

<td>

<button
onClick={()=>
editActivity(
item
)
}

>

Edit

</button>

<button
style={{
background:"#1976d2",
color:"white",
border:"none",
padding:"8px 14px",
borderRadius:"6px",
marginRight:"10px",
cursor:"pointer"
}}

>

Edit </button>



<button
onClick={()=>
deleteActivity(
item.activity_id
)
}

>

Delete

</button>


<button
style={{
background:"#e53935",
color:"white",
border:"none",
padding:"8px 14px",
borderRadius:"6px",
cursor:"pointer"
}}

>

Delete </button>


</td>

</tr>

)

)

}

</tbody>

</table>

</div>

);

}

export default Activities;
