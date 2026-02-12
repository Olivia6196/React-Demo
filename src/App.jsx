import Footer from "./components/Footer"
import NavBar from "./components/NavBar"
import "./style.css"
import orange from "./assets/orange.jpg"
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
     <NavBar />
    <div className="text">Hello World</div>
    <img src="/Images/blackpic.jpg" alt="Black Image" />
    <img src={orange} alt="Orange Image" />
    <Footer />
   
    </>
  )
}// this is called a funtional component

export default App
