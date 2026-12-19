    import { useState } from "react";
    import "./App.css";

    // part A :
    const products = [
    { id: 1, name: "code ice", price: 130 },
    { id: 2, name: "Code red", price: 150 },
    { id: 3, name: "code blue ", price: 180 },
    ];

    function ShoopingCard() {
    const [quantity, setQuantity] = useState({
        1: 0,
        2: 0,
        3: 0,
    });

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [submittedOrder, setSubmittedOrder] = useState(null);

    const total = products.reduce(
        (sum, product) => sum + product.price * quantity[product.id],
        0
    );

    function handleSubmit(e) {
        e.preventDefault();
        if (total === 0) {
        alert("Please select at least one product before submitting.");
        return;
        }

        const orderedItems = products
        .filter((product) => quantity[product.id] > 0)
        .map((product) => ({
            name: product.name,
            qty: quantity[product.id],
            subtotal: product.price * quantity[product.id],
        }));

        setSubmittedOrder({
        name,
        phone,
        address,
        items: orderedItems,
        total,
        });
    }

    return (
        <div className="app-container">
        {/* Brand Header */}
        <header className="brand-header">
            <h1>ELVO</h1>
            <span>PARFUM</span>
        </header>

        {/* Part A: Products */}
        <div className="products-grid">
            {products.map((product) => (
            <div className="product-card" key={product.id}>
                <h2>{product.name}</h2>
                <p className="price">{product.price} MAD</p>

                <div className="quantity-controls">
                <button
                    type="button"
                    className="qty-btn"
                    onClick={() =>
                    setQuantity({
                        ...quantity,
                        [product.id]: Math.max(0, quantity[product.id] - 1),
                    })
                    }
                >
                    -
                </button>

                <span className="qty-value">{quantity[product.id]}</span>

                <button
                    type="button"
                    className="qty-btn"
                    onClick={() =>
                    setQuantity({
                        ...quantity,
                        [product.id]: quantity[product.id] + 1,
                    })
                    }
                >
                    +
                </button>
                </div>
            </div>
            ))}
        </div>

        {/* Part B: Client Information */}
        <form className="order-form" onSubmit={handleSubmit}>
            <h2 className="total-display">Total: {total} MAD</h2>

            <label>
            Enter your name:
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            </label>

            <label>
            Enter your phone number:
            <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
            />
            </label>

            <label>
            Enter your address:
            <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
            />
            </label>

            <button type="submit" className="submit-btn">
            Submit Order
            </button>
        </form>

        {/* Order Summary Receipt */}
        {submittedOrder && (
            <div className="order-summary">
            <h3>Order Summary</h3>
            <p>
                <strong>Name:</strong> {submittedOrder.name}
            </p>
            <p>
                <strong>Phone:</strong> {submittedOrder.phone}
            </p>
            <p>
                <strong>Address:</strong> {submittedOrder.address}
            </p>

            <h4>Items Ordered:</h4>
            <ul>
                {submittedOrder.items.map((item) => (
                <li key={item.name}>
                    <span>
                    {item.name} × {item.qty}
                    </span>
                    <span>{item.subtotal} MAD</span>
                </li>
                ))}
            </ul>

            <p className="summary-total">
                <strong>Total: {submittedOrder.total} MAD</strong>
            </p>
            </div>
        )}
        </div>
    );
    }

export default ShoopingCard;
