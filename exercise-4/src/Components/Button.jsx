export default function Button({handleClick, print}) {
    return(
        <button onClick={"handleClick"}>{print}</button>
    )
}