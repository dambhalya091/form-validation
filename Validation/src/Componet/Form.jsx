import React from 'react'
import { useState, useRef } from 'react';


function Form() {

    const  [Email, setEmail] = useState("Mohan");
    const [selectDropdown, setSelectDropdown] = useState("def");
    const [Pass,setPass]=useState(18)
    const [Address,setAddress]=useState("address")
    const [City,setCity]=useState("City")
    const[Option,setOption]=useState("op")

     const handleSubmit = () => {
    localStorage.setItem("Email", Email);
    localStorage.setItem("Pass", Pass)
    localStorage.setItem("Address",Address)
    localStorage.setItem("City",City)
  }
    const nameRef = useRef();
  console.log(nameRef);
  return (
    <div>
        <div className='formss'>
            <h1>Form validation</h1>

        
        <input placeholder='Email'
          type="email"
          onChange={(e) => {
            console.log(e);
            setEmail(e.target.value);
          }}
        />
          
          <input placeholder='password'
          type="password"
          onChange={(e) => {
            console.log(e);
            setPass(e.target.value);
          }}
        />

        <textarea className='ab'  placeholder='Address'
        onChange={(e) => {
            console.log(e);
            setAddress(e.target.value);
          }}
        >

        </textarea>


          <input type="text" placeholder='City'
          onChange={(e)=>{

              console.log(e)
              setCity(e.target.value);
              
            }
        }
          />

          <select  name="" value={setOption} id="" 
          onChange={(e)=>{
            console.log(e)
            setOption(e.target.value);

          }}>
            <option value="">State</option>
            <option value="gj">Gujrat</option>
            <option value="mh">Mahrashtra</option>
            <option value="rj">Rajsthan</option>
          </select>
         


        <button onClick={handleSubmit}>submit form</button>
        </div>


    </div>
  )
}

export default Form