import { useContext } from "react"
import { AppContext } from "../context/AppContext"

export const Home = () => {
const [theme,darkmode] = useContext(AppContext)

    return (<div className={theme === true ? "bg-amber-700" : "bg-blue-500"}>
    
    <h1>home</h1>
    <button onClick={() => darkmode()}>Toggle Dark mode</button>
    </div>
    
)
}