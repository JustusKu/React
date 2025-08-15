export default function Button({click, print}){
    
    return(
        <>
        <button onClick={print}>{click}</button>

        </>
    )
}