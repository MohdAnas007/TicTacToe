const Square=(props)=>{

    return (

     <button className="Square" onClick={props.onClick}>
        <h5>{props.value}</h5>
     </button>
    )
}

export default Square;
