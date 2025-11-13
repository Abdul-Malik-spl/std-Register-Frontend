import React from 'react'

const InputNlabel = (props) => {
  return (
    <div className={props.Blockclass}>
        <label htmlFor={props.htmlFor}>{props.label}</label>
        <input type={props.type} id={props.htmlFor} className={props.inputClass} name={props.htmlFor} placeholder={props.placeholder}/>
    </div>
  )
}
export default InputNlabel

