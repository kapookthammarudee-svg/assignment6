import { useState } from 'react'
function Datacomponent(){
    const [data, setdata] = useState ([
        {Id:1,name:"เฮง",gender:"ชาย"},
        {Id:2,name:"เสก",gender:"ชาย"}
    ])
    const [show, setShow] = useState(true)
    return(
        <>
        <h1>จำนวนประชากร {data.length}</h1>
        <button onClick={()=>setShow(!show)}>สลับ</button>
        <ul>
            {data.map((item) => (
            <li key={item.Id}>{item.Id} | {item.name} | {item.gender}</li>
            ))}
        </ul>
        </>
    )
}
export default Datacomponent