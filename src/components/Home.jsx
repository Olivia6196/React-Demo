import Button from "./Button"

function Home(props) {
   return (
     <>
       <h1>{props.title}</h1>
       <p>
         {props.description}
       </p>
       <Button text="Click me!" isLink={false} />
       <Button text="Go to Google" isLink={true} href="https://www.google.com" />
     </>
   ) 
}
export default Home

// props means properties. It is a way to pass data from a parent component to a child component. It is an object that contains the data that is passed from the parent component to the child component. The child component can access the props object and use the data that is passed from the parent component.