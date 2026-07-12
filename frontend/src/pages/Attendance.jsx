import { useEffect,useState } from "react";
import axios from "axios";

function Attendance(){

const[
attendance,
setAttendance
]=useState([]);

const[
studentId,
setStudentId
]=useState("");

const[
date,
setDate
]=useState("");

const[
status,
setStatus
]=useState("Present");

const[
editId,
setEditId
]=useState(null);

const[
search,
setSearch
]=useState("");


useEffect(()=>{

loadAttendance();

},[]);

const loadAttendance=
async()=>{

const res=
await axios.get(
"http://localhost:5000/attendance"
);

setAttendance(
res.data
);

};

const saveAttendance=
async()=>{

if(editId){

await axios.put(

`http://localhost:5000/attendance/${editId}`,

{

student_id:
studentId,

date:
date,

status:
status

}

);

alert(
"Updated"
);

}

else{

await axios.post(

"http://localhost:5000/attendance",

{

student_id:
studentId,

date:
date,

status:
status

}

);

alert(
"Added"
);

}

setStudentId("");

setDate("");

setStatus(
"Present"
);

setEditId(
null
);

loadAttendance();

};

const editAttendance=
(item)=>{

setEditId(
item.attendance_id
);

setStudentId(
item.student_id
);

setDate(
item.attendance_date
);

setStatus(
item.status
);

};

const deleteAttendance=
async(id)=>{

await axios.delete(

`http://localhost:5000/attendance/${id}`

);

alert(
"Deleted"
);

loadAttendance();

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
📅 Attendance Management
</h1>




<h1>
Attendance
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

placeholder=
"Student ID"

value={
studentId
}

onChange={
(e)=>

setStudentId(
e.target.value
)

}

/>

<br/><br/>

<input

type="date"

value={
date
}

onChange={
(e)=>

setDate(
e.target.value
)

}

/>

<br/><br/>

<select

value={
status
}

onChange={
(e)=>

setStatus(
e.target.value
)

}

>

<option>
Present
</option>

<option>
Absent
</option>

</select>

<br/><br/>

<button
onClick={saveAttendance}
style={{
background:"#1565c0",
color:"white",
padding:"12px 25px",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontSize:"16px",
fontWeight:"bold"
}}

>


{

editId

?

"Update"

:

"Add"

}

Attendance

</button>

<br/><br/>

<input

type="text"

placeholder=
"Search Student ID"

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

<br/><br/>

</div>

<table
style={{
width:"100%",
background:"white",
borderCollapse:"collapse",
boxShadow:"0 3px 12px rgba(0,0,0,0.12)",
borderRadius:"12px",
overflow:"hidden"
}}
>


<thead>

<tr>

<th>
Student
</th>

<th>
Date
</th>

<th>
Status
</th>

<th>
Action
</th>

</tr>

</thead>

<tbody>

{


    attendance

.filter(
(item)=>

item.student_id

.toString()

.includes(
search
)

)

.map(

(item)=>(

<tr
key={
item.attendance_id
}
>

<td>
{
item.student_id
}
</td>

<td>
{
item.attendance_date
}
</td>

<td>

<span
style={{
padding:"6px 12px",
borderRadius:"20px",
background:
item.status==="Present"
?
"#d4edda"
:
"#f8d7da",

color:
item.status==="Present"
?
"green"
:
"red",

fontWeight:"bold"
}}

>

{item.status}

</span>

</td>


<td>

<button
onClick={()=>
editAttendance(
item
)
}

>

Edit

</button>

<button
onClick={()=>
deleteAttendance(
item.attendance_id
)
}

>

Delete

</button>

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

export default Attendance;
