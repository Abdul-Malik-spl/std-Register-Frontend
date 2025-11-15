import React,{useEffect, useState} from 'react'

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import './Styles/AdminPage.css'
import { api } from './apiurl'
import axios from 'axios'
import {MaterialReactTable} from 'material-react-table';
import { faHammer,faCancel,faClose } from '@fortawesome/free-solid-svg-icons';
export const AdminPage = () => {

  let[workshopDetail,setWorkShopDetail]=useState([]) 
  let[manualDetail,setManualDetail]=useState([])
  let[courseName,setCourseName]=useState("")
  let[courseAdd,setCourseAdd]=useState([])

  useEffect(()=>{
    axios(`${api}/manual-options`)
    .then(s=>{setManualDetail(s.data?.data);console.log(s);
    })
    .catch(err=>console.log(err))
  },[])
 useEffect(()=>{
    axios(`${api}/workshop`)
    .then(s=>setWorkShopDetail(s.data))
    .catch(err=>console.log(err))
  },[])
console.log(manualDetail);

const columns = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'phone', header: 'Phone' },
  { accessorKey: 'dob', header: 'DOB' },
  { accessorKey: 'city', header: 'City' },
  { accessorKey: 'educationQualification', header: 'Qualification' },
  { accessorKey: 'completedYear', header: 'Completed Year' },
  { accessorKey: 'cgpa', header: 'CGPA' },
  { accessorKey: 'selectCourse', header: 'Select Course' },
  { accessorKey: 'joiningData', header: 'Joining Data' },
];

let courseCollection=()=>{
if(courseName){
 let findNameAlreadyThere=manualDetail?.selectCourse?.find(a=>a.toLocaleLowerCase()==courseName.toLocaleLowerCase())
 if(findNameAlreadyThere){
  alert("This Course Already There")
  return
 }
 let val=courseAdd.find(a=>a.toLocaleLowerCase()==courseName.toLocaleLowerCase())
 console.log(val);
 
 if(val){
 alert("already there")
 return
 }
 setCourseAdd([...courseAdd,courseName])
  setCourseName("")
}
}
let val="Malik"


  
  return (
    <div className='AdminPage'>
      <nav>
        <div></div>
        <div></div>
      </nav>
      <h1 style={{textAlign:"center",color:"white"}}>Student Register List</h1>
      <div className='studentDetails' style={{marginTop:"20px"}}>
        {/* <MaterialReactTable columns={columns} data={workshopDetail} /> */}
        {/* {workshopDetail.length<0?<h1>No Student Register</h1>:<MaterialReactTable columns={columns} data={workshopDetail} />} */}
      </div>
      <h1 style={{textAlign:"center",marginTop:"20px",color:"white"}}>Manually Add Course And Joining Date</h1>
      <div className='add-course-join'>
          <div className='corseShow'style={manualDetail?.selectCourse?.length==0?{display:"flex",alignItems:"center",justifyContent:"center",color:"white"}:{}}>
             {manualDetail?.selectCourse?.length==0?<h3>No Corses There</h3>:""}
           {manualDetail?.selectCourse?.map((a,b)=><div key={b} className='coursebox'>{a}</div>)}
         </div>
         <div className='addCourseTxtSec'>
              <input placeholder='Enter Corse Name' name='couseName' onChange={(e)=>setCourseName(e.target.value)} value={courseName}/>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <button onClick={courseCollection}>Add Course</button>
              <button>Submit</button>
                </div>
              <div className='corsecollectionlistshow'>
                {courseAdd.map((a,b)=>{
                  return <span key={b} className='coursCollectItem'>{a}<FontAwesomeIcon icon={faClose} height={"10px"} width={"10px"} color='white' style={{background:"red",cursor:"pointer",borderRadius:"10px",marginLeft:"2px"}}/></span>
                })}
              </div>
         </div>
      </div>
         <div className='add-course-join'>
          <div>

         </div>
         <div>

         </div>
      </div>
    </div>
  )
}

/*
  email: { type: String, required: true },
  name: { type: String, required: true },
  dob: { type: Date },
  phone: { type: String },
  city:{type:String},
  educationQualification: { type: String },
  completedYear: { type: Number },
  cgpa: { type: Number },

*/ 