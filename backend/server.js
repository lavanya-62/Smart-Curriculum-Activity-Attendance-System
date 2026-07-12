const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
"/uploads",
express.static(
path.join(
__dirname,
"uploads"
)
)
);



const db =
mysql.createConnection({

host:
"localhost",

user:
"root",

password:
"Lavanya@062",

database:
"smart_curriculum"

});



db.connect((err)=>{

if(err){

console.log(err);

}

else{

console.log(
"Database Connected Successfully"
);

}

});



app.get("/",(req,res)=>{

res.send(
"Smart Curriculum Backend Running"
);

});



app.get(
"/students",
(req,res)=>{

db.query(

"SELECT * FROM students",

(err,result)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
result
);

}

}

);

}

);

app.post(
"/students",
(req,res)=>{

const{

name,
email,
department,
year_of_study

}=req.body;

db.query(

`
INSERT INTO students
(
name,
email,
department,
year_of_study
)

VALUES
(
?,
?,
?,
?
)
`,

[
name,
email,
department,
year_of_study
],

(err)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
"Student Added Successfully"
);

}

}

);

}

);

app.put(
"/students/:id",
(req,res)=>{

const{

name,
email,
department,
year_of_study

}=req.body;

db.query(

`
UPDATE students

SET

name=?,
email=?,
department=?,
year_of_study=?

WHERE student_id=?
`,

[
name,
email,
department,
year_of_study,
req.params.id
],

(err)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
"Student Updated"
);

}

}

);

}

);

app.delete(
"/students/:id",

(req,res)=>{

db.query(

`
DELETE FROM students
WHERE student_id=?
`,

[
req.params.id
],

(err)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
"Student Deleted"
);

}

}

);

}

);


app.get(
"/attendance",

(req,res)=>{

db.query(

"SELECT * FROM attendance",

(err,result)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
result
);

}

}

);

}

);

app.post(
"/attendance",

(req,res)=>{

const{

student_id,
date,
status

}=req.body;

db.query(

`
INSERT INTO attendance
(
student_id,
attendance_date,
status
)

VALUES
(
?,
?,
?
)
`,

[
student_id,
date,
status
],

(err)=>{

if(err){

console.log(err);

res
.status(500)
.send(err);

}

else{

res.send(
"Attendance Added"
);

}

}

);

}

);

app.put(
"/attendance/:id",

(req,res)=>{

const{

student_id,
date,
status

}=req.body;

db.query(

`
UPDATE attendance

SET

student_id=?,
attendance_date=?,
status=?

WHERE attendance_id=?
`,

[
student_id,
date,
status,
req.params.id
],

(err)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
"Attendance Updated"
);

}

}

);

}

);

app.delete(
"/attendance/:id",

(req,res)=>{

db.query(

`DELETE FROM attendance
WHERE attendance_id=?`,

[
req.params.id
],

(err)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
"Attendance Deleted"
);

}

}

);

}

);

app.get(
"/activities",
(req,res)=>{

db.query(

"SELECT * FROM activities",

(err,result)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
result
);

}

}

);

}

);

app.get(
"/certificates",

(req,res)=>{

db.query(

"SELECT * FROM certificates",

(err,result)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
result
);

}

}

);

}

);

app.post(
"/activities",
(req,res)=>{

const{

student_id,
activity_name,
activity_type,
points

}=req.body;

db.query(

`
INSERT INTO activities
(
student_id,
activity_name,
activity_type,
points
)

VALUES
(
?,
?,
?,
?
)
`,

[
Number(student_id),
activity_name,
activity_type,
Number(points)
],

(err,result)=>{

if(err){

console.log(err);

return res
.status(500)
.send(err);

}

res.send(
"Activity Added"
);

}

);

}

);


app.put(
"/activities/:id",
(req,res)=>{

const{

student_id,
activity_name,
activity_type,
points

}=req.body;

db.query(

`
UPDATE activities

SET

student_id=?,
activity_name=?,
activity_type=?,
points=?

WHERE activity_id=?
`,

[
student_id,
activity_name,
activity_type,
Number(points),
req.params.id
],

(err)=>{

if(err){

res.status(500).send(err);

}

else{

res.send(
"Activity Updated"
);

}

}

);

}

);

app.delete(
"/activities/:id",
(req,res)=>{

db.query(

`DELETE FROM activities
WHERE activity_id=?`,

[
req.params.id
],

(err)=>{

if(err){

res.status(500).send(err);

}

else{

res.send(
"Activity Deleted"
);

}

}

);

}

);





app.post(
"/certificates",

(req,res)=>{

const{

student_id,
certificate_name,
event_name,
upload_date,
certificate_file

}=req.body;

db.query(

`
INSERT INTO certificates
(
student_id,
certificate_name,
event_name,
upload_date,
certificate_file
)

VALUES
(
?,
?,
?,
?,
?
)
`,

[
student_id,
certificate_name,
event_name,
upload_date,
certificate_file
],

(err)=>{

if(err){

console.log(err);

res
.status(500)
.send(err);

}

else{

res.send(
"Certificate Uploaded"
);

}

}

);

}

);



app.delete(
"/certificates/:id",

(req,res)=>{

db.query(

`
DELETE FROM certificates
WHERE certificate_id=?
`,

[
req.params.id
],

(err)=>{

if(err){

res
.status(500)
.send(err);

}

else{

res.send(
"Certificate Deleted"
);

}

}

);

}

);



app.listen(
5000,

()=>{

console.log(
"Server Running on Port 5000"
);

}

);
