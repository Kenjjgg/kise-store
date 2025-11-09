const { useState, useEffect } = React;

const mockProducts = [
  {
    id: 1,
    name: "T-Shirt",
    price: 100000,
    imageUrl:
      "https://i.pinimg.com/1200x/27/b5/a1/27b5a1602087a7113d58118e357bdc54.jpg",
  },
  {
    id: 2,
    name: "Tank Top Vest",
    price: 80000,
    imageUrl:
      "https://i.pinimg.com/736x/09/f6/7e/09f67e971a1edd53cc30b4a554a91a75.jpg",
  },
  {
    id: 3,
    name: "Cardigan",
    price: 50000,
    imageUrl:
      "https://i.pinimg.com/1200x/f6/34/e7/f634e72dccc2f2ba9b818ac3f9879746.jpg",
  },
  {
    id: 4,
    name: "Zipper Jacket",
    price: 180000,
    imageUrl:
      "https://i.pinimg.com/1200x/67/54/fd/6754fd0b92f25fe50d0c7e2ec2d4edc1.jpg",
  },
  {
    id: 5,
    name: "Celana Jeans",
    price: 300000,
    imageUrl:
      "https://i.pinimg.com/736x/21/1e/e6/211ee6dcaf840c29107eaa3853449057.jpg",
  },
  {
    id: 6,
    name: "Sweat Pants",
    price: 100000,
    imageUrl:
      "https://i.pinimg.com/1200x/ca/45/24/ca4524dd51c5a250d71e72454202ad28.jpg",
  },
  {
    id: 7,
    name: "Track Pants",
    price: 150000,
    imageUrl:
      "https://i.pinimg.com/1200x/5d/9c/a2/5d9ca2b35d368a21e6c6aad9b550761e.jpg",
  },
  {
    id: 8,
    name: "Baggy Pants",
    price: 80000,
    imageUrl:
      "https://i.pinimg.com/736x/66/a5/7a/66a57a65fb0efc2b424dff042e5275c3.jpg",
  },
];

function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Cari produk..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

function ProductCard({ product, onAddToCart }) {
  const handleCLick = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} />
      <h3>{product.name}</h3>
      <p>Rp {product.price.toLocaleString("id-ID")}</p>
      <button onClick={handleCLick}>+ Tambah ke Keranjang</button>
    </div>
  );
}

function ProductList({ searchTerm, onAddToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(mockProducts);
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-list">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

function Cart({ cartItems, onCheckout }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Keranjang Belanja</h2>
      {cartItems.length === 0 ? (
        <p>Keranjang masih kosong.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <span>
                {item.name} (x{item.quantity})
              </span>
              <span>
                Rp {(item.price * item.quantity).toLocaleString("id-ID")}
              </span>
            </div>
          ))}
          <hr />
          <div className="cart-total">
            <strong>Total:</strong>
            <strong>Rp {totalPrice.toLocaleString("id-ID")}</strong>
          </div>

          <button className="checkout-button" onClick={onCheckout}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleCheckout = () => {
    alert("Checkout berhasil!");
    setCartItems([]);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Kise Store</h1>
        <SearchBar onSearch={setSearchTerm} />
      </header>
      <main className="content">
        <div className="products-section">
          <h2>Daftar Produk</h2>
          <ProductList searchTerm={searchTerm} onAddToCart={handleAddToCart} />
        </div>
        <div className="cart-section">
          <Cart cartItems={cartItems} onCheckout={handleCheckout} />
        </div>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
