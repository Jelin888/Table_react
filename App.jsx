import React from 'react'

const StudentTable=()=>{
  const students=[
    { id: 1, name: "Arun", age: 20, rollNo: "S101" },
    { id: 2, name: "Bala", age: 21, rollNo: "S102" },
    { id: 3, name: "Charan", age: 19, rollNo: "S103" },
    { id: 4, name: "Divya", age: 22, rollNo: "S104" },
    { id: 5, name: "Esha", age: 20, rollNo: "S105" },
    { id: 6, name: "Farhan", age: 23, rollNo: "S106" },
    { id: 7, name: "Gokul", age: 21, rollNo: "S107" },
    { id: 8, name: "Hari", age: 20, rollNo: "S108" },
    { id: 9, name: "Isha", age: 19, rollNo: "S109" },
    { id: 10, name: "Jeeva", age: 22, rollNo: "S110" },
  ];
  return (
    <div style={{textAlign:"center"}}>
      <center>
      <h1>Student Table</h1>
      <table border="2">
        <thead>
       <tr>
        <th>Name</th>
        <th>ID</th>
        <th>Age</th>
        <th>Roll No</th>
       </tr>
        </thead>
     
       {students.map((students)=>(
        <tr key={students.id}>
          <td>{students.id}</td>
          <td>{students.name}</td>
          <td>{students.age}</td>
          <td>{students.rollNo}</td>
        </tr>
       ))}
       </table>
       </center>
    </div>
  )
}

export default StudentTable