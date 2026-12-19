// create component CustomerForm
import { useState } from 'react';

function CustomerForm() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    return (
        <form>
        <label>
            Enter your name:
            <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            />
        </label>

        <label>
            Enter your phone:
            <input 
            type="tel" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            />
        </label>

        <label>
            Enter your address:
            <input 
            type="text" 
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
            />
        </label>

        <div>
            <h2>Customer Information</h2>

            <p>Name: {name || "No name entered"}</p>
            <p>Phone: {phone}</p>
            <p>Address: {address}</p>
        </div>
        </form>
        
);
}

export default CustomerForm;
