import { useReducer } from "react";
import CustomState from "./customState";

const initialState = {count:0};
    
function reducer (state,action){
    switch(action.type){
        case 'increment':
            return{count:state.count+1};
        case 'decrement':
            return{count:state.count-1};
        default:
            break;
    }
}

export default function Temp({ homecontent }) {
    
    const[state,dispatcher] = useReducer(reducer,initialState);

    return (
    <div className="page-content">
        <h2> 
         {homecontent}
        </h2>
        <h2>
            Rate: {state.count}
        </h2>
        <div className="bg-red-800">
            <button className="page-btn" onClick={()=>dispatcher({type:"increment"})}>Add Rating</button>
            <button className="page-btn" onClick={()=>dispatcher({type:"decrement"})}>Reduce Rating</button>
        </div>
        <div className="text-3xl font-bold underline bg-red-800">
            <CustomState />
        </div>
    </div>); 
}