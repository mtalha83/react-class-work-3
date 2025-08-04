import { useState, type ChangeEvent, type FormEvent } from "react"

const Newsletter = ()=>{
const [email, setEmail] = useState("")

const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) =>{
    console.log("event", event.target.value);
    setEmail(event.target.value)
    
}

const onSubmit = (e: FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    console.log("email submitted", email);
    

}


return(
<section className="newsletter-section">
    <h2>subscribe to email</h2>
    <form action="" className="newsletter-form" onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
    <input 
    value={email} 
    onChange={handleEmailChange} 
    type="email"
    id="email" 
    placeholder="type your email"/>
    <button type="submit">Submit</button>

    </form>
</section>


)

}

export default Newsletter