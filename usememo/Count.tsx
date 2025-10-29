import { useState, useMemo } from 'react';

import { initialItems } from './Utils';


export default function Demo(){

    const [count, setCount] = useState(0)
    const [items] = useState(initialItems)

    {/*before usememo*/}
    {/*
        
        
        */}


    {/*usememo*/}
    const selectedItem = useMemo(
        () => items.find((item)=> item.isSelected),
        [items],
    )
    return (
        <div>
            <p>Count: {count}</p>
            <h1>Selected Item : {selectedItem?.id}</h1>
            <button onClick={()=> setCount(count +1)}> Increment</button>
        </div>
    )
}