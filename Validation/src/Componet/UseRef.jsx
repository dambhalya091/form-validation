import React from 'react'
import { useRef } from 'react'

function UseRef() {

    const Email=useRef()
    const pass=useRef()
    const Address=useRef()
    const City=useRef()
  

    function Submit(){
        console.log("Email:",Email.current.value)
        console.log("Password:",pass.current.value)
        console.log("Adress:",Address.current.value)
        console.log("City:",City.current.value)
        

        localStorage.setItem("information",JSON.stringify([
            {"Email":Email.current.value},
            {"password":pass.current.value},
            {"Address": Address.current.value},
            {"City": City.current.value},
           
        ]))

    }

  return (
    <div className='form'>

<input type="email" placeholder='Enter your email' ref={Email} />
<input type="password" placeholder='Enter your password' ref={pass} />
<input type="text" placeholder='Enter your Adress' ref={Address} />
<input type="text" placeholder='Enter your City' ref={City} />


<button  onClick={Submit}>Submit</button>

    </div>
  )
}

export default UseRef