function Card ({fname, lname}){
    return(
        <>
        <h1>{fname} {lname}</h1>
        <Profile fname={fname} lname={lname}/>
        </>
    )
}
export default Card
function Profile({fname, lname}) {
    return(
        <>
        <p>Name: {fname} {lname}</p> 
        </>
    )
}