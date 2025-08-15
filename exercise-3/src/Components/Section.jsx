import Button from "./Button";
import Header from "./Header";

export default function Section(){
        function handleClick(e){
            console.log("Boo")
        }
        
        
    
    return(
        <>
        <Header clickHere="Submit"/>
        <Button click="Tap here" print={handleClick}/>


        </>
    )
}