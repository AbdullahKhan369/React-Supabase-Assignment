import { useState } from "react"
import { createClient } from '@supabase/supabase-js';
const superbaseUrl = "https://wukfacamgesgbumucwyh.supabase.co"
const superbaseKey = "sb_publishable_qPPgHOog3K-3TQdpZbMmHw_urjsNdyw"
const supabase = createClient(superbaseUrl, superbaseKey)
 
export default function Signin() {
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
    //BY AI
const Signinbtnhandler = async () => {
  // async aur await lagana zaroori hai
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password
  });

  if (error) {
    console.log("Error aaya:", error.message);
  } else {
    console.log("User Create Ho Gaya!", data);
  }
}

    return (
        <>
        <h1>Sign In Page</h1>   
        <input type="text" placeholder="Enter your email" value={email} onChange={emailandpasswordhandler} />
        <input type="password" placeholder="Enter your password" value={password} onChange={emailandpasswordhandler} />
        <input type="button" value="Sign In" onClick={Signinbtnhandler} />
        </>

    )

}

