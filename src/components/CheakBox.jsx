import {useState} from "react";

export default function CheakBox() {
    const [like, setLike] = useState(false)

    function handleChange(e) {
        setLike(e.target.checked)
    }

    return (
        <>
        <label>
            <input checked={like} onChange={handleChange} type="checkBox" />
        </label>
        <p>Вам це {like ? 'подобається' : 'не подобається'}</p>
        </>
    )
}