import React from 'react'
import './Styles/AdminLog.css'
import InputNlabel from './InputNlabel'
export const AdminLogin = () => {
  let classes={blckcls:"AdminLogBlock",inputcls:"AdminLogInput"}
  let formDetails=[
    {label:"Admin Name",type:"text",htmlFor:"adminName",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Admin Name"},
    {label:"Password",type:"password",htmlFor:"adminPassword",Blockclass:classes.blckcls,inputClass:classes.inputcls,placeholder:"Enter Password"},
    ]
  return (
    <div className='adminLogPage'>
      <h3>Admin Login</h3>
      <form className='adminLogForm'>
       {formDetails.map((item,index)=>{
        return <InputNlabel key={index} label={item.label} type={item.type} htmlFor={item.htmlFor} Blockclass={item.Blockclass} inputClass={item.inputClass} placeholder={item.placeholder} />
       })}
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

