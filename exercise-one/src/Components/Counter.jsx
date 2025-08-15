function Counter(Count) {
    let [Count, setCount] = useState(0)
    return(
        <>
        <h1>Count: {Count}</h1>
        <button>-<button/>
        <button>+<button/>
        </>
    )

}
export default Counter
