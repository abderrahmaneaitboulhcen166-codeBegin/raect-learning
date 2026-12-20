// two components parent vs child
// Parent
function Parent(){
    function handleClick(){
        alert("notification sent")
    }
    return(
        <>
        <Child onNotify={handleClick} />
        </>
    )
}


// Child
function Child({onNotify}){
    return(
        <button
        onClick={onNotify}
        >
            Notification recived from child
        </button>
    )

}

