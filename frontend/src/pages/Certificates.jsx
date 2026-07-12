import { useEffect, useState } from "react";
import axios from "axios";

function Certificates() {

const [certificates, setCertificates] = useState([]);

const [studentId, setStudentId] = useState("");

const [certificateName, setCertificateName] = useState("");

const [eventName, setEventName] = useState("");

const [certificateFile, setCertificateFile] = useState("");

useEffect(() => {

loadCertificates();

}, []);

const loadCertificates = async () => {

const res = await axios.get(
"http://localhost:5000/certificates"
);

setCertificates(res.data);

};

const uploadCertificate = async () => {

try {

if (
!studentId ||
!certificateName ||
!eventName ||
!certificateFile
) {

alert("Fill all fields");
return;

}

await axios.post(
"http://localhost:5000/certificates",
{
student_id: studentId,
certificate_name: certificateName,
event_name: eventName,
upload_date: new Date().toISOString().split("T")[0],
certificate_file: certificateFile
}
);

alert("Certificate Uploaded");

setStudentId("");
setCertificateName("");
setEventName("");
setCertificateFile("");

loadCertificates();

}
catch (err) {

console.log(err);

alert("Upload Failed");

}

};

const deleteCertificate = async (id) => {

try {

await axios.delete(
`http://localhost:5000/certificates/${id}`
);

alert("Certificate Deleted");

loadCertificates();

}
catch (err) {

console.log(err);

alert("Delete Failed");

}

};

return (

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
📜 Certificates Management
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
onChange={(e)=>setStudentId(e.target.value)}
/>

<br/><br/>

<input
placeholder="Certificate Name"
value={certificateName}
onChange={(e)=>setCertificateName(e.target.value)}
/>

<br/><br/>

<input
placeholder="Event Name"
value={eventName}
onChange={(e)=>setEventName(e.target.value)}
/>

<br/><br/>

<input
type="text"
placeholder="certificate.pdf"
value={certificateFile}
onChange={(e)=>setCertificateFile(e.target.value)}
/>

<br/><br/>

<button
onClick={uploadCertificate}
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
Upload Certificate
</button>

</div>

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

<th>ID</th>
<th>Name</th>
<th>Event</th>
<th>Date</th>
<th>File</th>
<th>Download</th>
<th>Delete</th>

</tr>

</thead>

<tbody>

{certificates.map((item)=>(

<tr key={item.certificate_id}>

<td>{item.certificate_id}</td>

<td>{item.certificate_name}</td>

<td>{item.event_name}</td>

<td>{item.upload_date}</td>

<td>{item.certificate_file}</td>

<td>

<a
href={`http://localhost:5000/uploads/${item.certificate_file}`}
target="_blank"
rel="noreferrer"
style={{
background:"#1976d2",
color:"white",
padding:"8px 15px",
borderRadius:"6px",
textDecoration:"none"
}}
>
⬇ Download
</a>

</td>

<td>

<button
onClick={() =>
deleteCertificate(item.certificate_id)
}
style={{
background:"#e53935",
color:"white",
border:"none",
padding:"8px 15px",
borderRadius:"6px",
cursor:"pointer"
}}
>
🗑 Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default Certificates;