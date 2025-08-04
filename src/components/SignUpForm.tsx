import { useState, type ChangeEvent, type FormEvent } from "react"
import "./Newsletter/Newsletter.css"

const SignUpForm = () =>{

     const [user, setUser] = useState({name: "", email:"", password:"", confirmPassword:""})
    
        

            const {name, email, password, confirmPassword} = user

    const handleUserInput = (e: ChangeEvent<HTMLInputElement>)=>{
        setUser((prevData)=>({
            ...prevData,
            [e.target.name]: e.target.value,
        }))
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        console.log("user", user);
        
    }

    return(

        <section>
            <h2>Sign Up</h2>

        <form action="" className="newsletter-form" onSubmit={handleSubmit}>
            <input type="text" value={name} name="name" id="" placeholder="type your name"/>
            <input type="email" value={email} name="" id="email" placeholder="type your email" />
            <input type="password" value={password} name="password" id="" placeholder="type your password"/>
            <input type="password" value={confirmPassword}  name="confirmPassword" id="" placeholder="confirm password" />
            <button type="submit">SignUp</button>


        </form>
        </section>

    )

}

export default SignUpForm