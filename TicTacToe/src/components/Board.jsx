import { useState } from "react";
import Square from "./square"

const Board=()=>{
    const [square,setSquare]=useState(Array(9).fill(null));
    const [user,setuser]=useState('X');
    let mat=[
        // rows
        [0,1,2],
        [3,4,5],
        [6,7,8],
        // col
        [0,3,6],
        [1,4,7],
        [2,5,8],

        // diagonals
        [0,4,8],
        [2,4,6]

    ]
    const Winner=(squares)=>{
        for(let [a,b,c] of mat){
            if(squares[a] && squares[a]===squares[b] && squares[a]===squares[c]){
                return squares[a];

            }

        }
        return null;

    }

    const handleClick=(index)=>{
        if (square[index]) return;
        // assuming user X plays first;
        const NewState=[...square];
        NewState[index]=user;
        const winner=Winner(NewState);
        if(winner){
            alert(`${winner} wins!`); setSquare(Array(9).fill(null)); setUser("X"); return;


        }

        setSquare(NewState);


        setuser(user==='X'?'O':'X');
        let AllFill=true;

        for(let val of NewState){
            if(val===null)
            {
                AllFill=false;

                break;

            }
        }

        if(AllFill){
            setSquare(Array(9).fill(null));
            setuser('X');
            alert("Resetting all values");
        }
    }


    return (

        <div className="Board">

            
            <div className="row">
                <Square value={square[0]} onClick={()=>handleClick(0)}/>
                <Square value={square[1]} onClick={()=>handleClick(1)}/>
                <Square value={square[2]} onClick={()=>handleClick(2)}/>
            </div>
            <div className="row">
                <Square value={square[3]} onClick={()=>handleClick(3)}/>
                <Square value={square[4]} onClick={()=>handleClick(4)}/>
                <Square value={square[5]} onClick={()=>handleClick(5)}/>
            </div>
            <div className="row">
                <Square value={square[6]} onClick={()=>handleClick(6)}/>
                <Square value={square[7]} onClick={()=>handleClick(7)}/>
                <Square value={square[8]} onClick={()=>handleClick(8)}/>
            </div>

             


        </div>



    )

}

export default  Board;

