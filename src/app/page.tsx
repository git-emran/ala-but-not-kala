import NavBar from "./components/NavBar"
import { items } from "./lib/data"


export default function Home() {

  return (
    <div className="min-h-screen">
    
      <NavBar items={items} />

    </div>
  
  )
}
