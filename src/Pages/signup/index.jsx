import { useState } from "react"

export default function Signup() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const emailandpasswordhandler = (e) => {
    if (e.target.type === "text") {
        setEmail(e.target.value)
        console.log(email)
    } else if (e.target.type === "password") {
        setPassword(e.target.value)
        console.log(password)
    }}

    return (
        <>
        <h1>Sign Up Page</h1>
        <input type="text" placeholder="Enter your email" value={email} onChange={emailandpasswordhandler} />
        <input type="password" placeholder="Enter your password" value={password} onChange={emailandpasswordhandler} />
        <input type="button" value="Sign Up" />
        </>

    )

}
