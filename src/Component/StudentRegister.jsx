import React,{useRef} from 'react'
import InputNlabel from './InputNlabel'
import logo from './Image/logo2.jpeg'
import abdul from './Image/abdulkalam.png'
import SliderImage from './SliderComponent'




export const StudentRegister = () => {



  let classes={
    blckcls:"block",
    inputcls:"inputclass",
  }
  let registerDetails=[
    {label:"Name",type:"text",htmlFor:"stdName",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your Full Name"},
    {label:"Email",type:"email",htmlFor:"email",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your Email"},
    {label:"Date of Birth",type:"date",htmlFor:"dob",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your Date of Birth"},
    {label:"Phone Number",type:"text",htmlFor:"phone",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your Phone Number"},
    {label:"City",type:"text",htmlFor:"city",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your City"},
    {label:"Educational Qualification",type:"text",htmlFor:"educationQualification",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your Educational Qualification"},   
    {label:"Completed Year",type:"number",htmlFor:"completedYear",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your Completed Year"},
    {label:"CGPA",type:"number",htmlFor:"cgpa",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Your CGPA"},
    // {label:"Select Course",type:"text",htmlFor:"selectCourse",Blockclass:classes.blckcls,inputClass:classes.inputcls},
    // {label:"Joining Date",type:"date",htmlFor:"joiningDate",Blockclass:classes.blckcls,inputClass:classes.inputcls}
  ]
  return (
    <div>
<NavBar/>
    <SliderImage/>
     <div className='registerContainer'>
       <form className='registerForm'>
        <h3 className='formHead'>Student Register Form</h3>
   {registerDetails.map((item,index)=>{
      return <InputNlabel key={index} label={item.label} type={item.type} htmlFor={item.htmlFor} Blockclass={item.Blockclass} inputClass={item.inputClass} placeholder={item.placeholder}/>
        })}            <div className={classes.blckcls}>          
          <label>Select Course</label>
         <select name="course" id="course" className={classes.inputcls}>             
          <option value="">Select Course</option>
            {/* <option value="2024-07-01">1st July 2024</option>
            <option value="2024-08-01">1st August 2024</option>
            <option value="2024-09-01">1st September 2024</option> */}
          </select>
        </div>
        <div className={classes.blckcls}>
          <label>Joining Date</label>
           <select name="joiningDate" id="joiningDate" className={classes.inputcls}>
            <option value="">Select Joining Date</option>             {/* <option value="2024-07-01">1st July 2024</option>
            <option value="2024-08-01">1st August 2024</option>
            <option value="2024-09-01">1st September 2024</option> */}
          </select>
        </div>
        <button type="submit" className='submitBtn'>Register</button>
      </form>
     </div>
         <div className='paragraphQt'>
          <div className='abdulkalamimgsec'>
            <img src={abdul} alt="A.P.J. Abdul Kalam" className='abdulkalamimg'/>
          </div>
          <div className='qtparasec'>
          <p className="">“Learning gives creativity, creativity leads to thinking, thinking provides knowledge,
             and knowledge makes you great. In IT, every bug you fix, 
             every feature you build, is a step toward greatness. Never stop learning.”</p>
        <h3 style={{color:"white",textAlign:"end"}}>-:A.P.J. Abdul Kalam</h3>
          </div>
     
        </div>
     <div className='formPageFooter'>
      <p style={{display:"flex",justifyContent:"space-between"}}><span>© 2025 VINSUP. All rights reserved.</span><span></span><span></span></p>
     </div>
    </div>
  )
}




export const NavBar=()=>{
  let navref=useRef(null);
  let [navopened,setNavOpened]=React.useState(false);
let navOpen=()=>{
setNavOpened(!navopened);
if(navopened){
  navref.current.classList.remove('navActive')
}else{
  navref.current.classList.add('navActive')
}}

let ulclick=()=>{
  alert('This Option is Disabled Right Now')
}
  return(
      <nav className='navbar'>
        <div><a href="https://vinsupinfotech.com/" target='_blank'><img src={logo} alt="logo" style={{width:"80px"}}/></a></div>
        <div className='list'>
          <ul className='ulTag' ref={navref} onClick={ulclick}>
            <li title='Right Now This Option Disable'style={{textAlign:"center"}}>Home</li>
            <li title='Right Now This Option Disable'style={{textAlign:"center"}}>About</li>
            <li title='Right Now This Option Disable'style={{textAlign:"center"}}>Contact</li>
            <li className='logBtnNav' title='Right Now This Option Disable'style={{textAlign:"center"}}>Login</li>
            </ul>
            <span className='hamburger' onClick={navOpen}>
              <svg xmlns="http://www.w3.org/2000/svg" height="34px" viewBox="0 -960 960 960" width="34px" fill="#fff"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
            </span>
         </div>
      </nav>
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
  selectCourse:[{type:String}],
  joiningData: [{ type: String}] 
*/ 


