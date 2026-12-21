import { useState } from 'react';
function PayementMethod(){
    const [payement, setPayement] = useState("Cash");
    return(
        
        <>
            <h1>Select Payment Method :</h1>

            <label>
                <input
                    type="radio"
                    value="Cash"
                    name="payement"
                    checked={payement === "Cash"}
                    onChange={(e)=>setPayement(e.target.value)}
                />
                Cash
            </label>

            <label>
                <input
                    type="radio"
                    value="Card"
                    name="payement"
                    checked={payement === "Card"}
                    onChange={(e)=>setPayement(e.target.value)}
                />
                Card
            </label>

            <label>
                <input
                    type="radio"
                    value="Bank Transfer"
                    name="payement"
                    checked={payement === "Bank Transfer"}
                    onChange={(e)=>setPayement(e.target.value)}
                />
                Bank Transfer
            </label>

            {
                payement === "Cash" ? (
                        <>
                            <h3>default Payement method is : {payement}</h3>
                        </>
                ) : (
                        <>
                            <h3>Payement method selected  : {payement}</h3>
                        
                        </>
                )
            }
        </>
    )
}

export default PayementMethod;