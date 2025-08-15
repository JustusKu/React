export default function Card({nameTag}) {
    return(
        <>
          <h2>{nameTag}</h2>
          <Button hamdleClick={handleClick} print="Downloaded"/>
        
        </>
      
    )
}