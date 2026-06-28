import { useNavigate } from "react-router-dom"

export default function Dashboard (){
const navigate = useNavigate()
const Signinbtnhandler = () => {
  navigate("./signin")
  
}
const Signupbtnhandler = () => {
  navigate("./signup")

}
   return(
    <>
    <h1>Dashboard</h1>
    <input type="button" value="Sign In" onClick={Signinbtnhandler} />
    <input type="button" value="Sign Up" onClick={Signupbtnhandler} />
    </>
   ) 
}
