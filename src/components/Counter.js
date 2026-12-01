import {useState} from 'react';

function Counter()
{
    let [counter, updatenumber] = useState(0);
    let increment = () => updatenumber(counter + 1);
    // let increment = () => setCounter(counter + 1);
    // let decrement = () => setCounter(counter - 1);
    function decrement() {
        updatenumber(counter - 1);
    }
    return (
        <div>
            <h2>Counter: {counter}</h2>
            <button onClick={ decrement } > - </button>
            <button onClick={ increment } > + </button>
        </div>
    )
}
export default Counter;