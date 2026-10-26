function Result(props){
    return(
        <div>
            {props.list.map((Element,index)=>
                <div key={index}>
                    {Element.nom} -- {Element.type}
                </div>
            )}
        </div>
    
    )
}
export default Result