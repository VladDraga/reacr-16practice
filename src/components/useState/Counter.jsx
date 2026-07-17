import { useState } from 'react'

export default function Counter() {
    const [count, setCount] = useState(0)
    const [age, setAge] = useState(1)
function handlePlusAge() {
    setAge(age + 1)
}

function handleMinusAge() {
    setAge(age - 1)
}

function handleClick() {
    setCount(count + 1)
}

    return (
        <>
            <button onClick={handleClick} type="button">Ви клікнули на мене {count} разів</button>
            <h1>Ваш вік: {age} </h1>
            <button type="button" onClick={handlePlusAge}>+1</button>
            <button type="button" onClick={handleMinusAge}>-1</button>
        </>
    )
}