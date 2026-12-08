import React, { useState } from 'react'

import '../LoginSignup/LoginSignup.css'







import user_icon from  '../Assests/person.png'
import password_icon from  '../Assests/password.png'
import email_icon from  '../Assests/email.png'

const Loginsignup = () => {



const [action,SetAction]=useState("Sign Up")





  return (
    <div className="cointainer">


<div className="header">


<div className="text">{action}</div>
<div className="underline"> </div>


</div>


<div className="inputs">

{action==="Login"?<div></div>:<div className="input">

<img src={user_icon} alt=''/>
<input type='text' placeholder='Name'/>


  </div>}

  



<div className="input">

<img src={email_icon} alt=''/>
<input type='email' placeholder='Enter your email'/>


  </div>


<div className="input">

<img src={password_icon} alt=''/>
<input type='password' placeholder='Password'/>


  </div>






</div>

{action==="Sign Up"?<div></div>:<div className="forget-password">Lost password  <span>Click here?</span>           </div>}



<div className="submit-cointainer">
  <div className={action==='Login'?'submit gray':'submit'} onClick={()=>{SetAction('Sign Up')}}       >Sign Up</div>
  <div className={action==='Signup'?'submit gray':'submit'}  onClick={()=>{SetAction('Login')}}    >Login</div>
</div>

    </div>
  )
}

export default Loginsignup