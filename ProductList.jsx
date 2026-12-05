import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plantCategories = [
  { name: "Air Purifying Plants", plants: [
    ["air-1","Snake Plant",24.99,"https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700"],
    ["air-2","Peace Lily",29.99,"https://images.unsplash.com/photo-1593482892290-f54927ae2b30?w=700"],
    ["air-3","Spider Plant",18.99,"https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=700"],
    ["air-4","Areca Palm",34.99,"https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=700"],
    ["air-5","Boston Fern",22.50,"https://images.unsplash.com/photo-1597055181300-a8e2f9c6f6b4?w=700"],
    ["air-6","Rubber Plant",31.50,"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700"]
  ] },
  { name: "Succulents & Cacti", plants: [
    ["suc-1","Aloe Vera",18.50,"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700"],
    ["suc-2","Jade Plant",16.99,"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700"],
    ["suc-3","Echeveria",14.99,"https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=700"],
    ["suc-4","Zebra Haworthia",13.50,"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700"],
    ["suc-5","Moon Cactus",12.99,"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700"],
    ["suc-6","String of Pearls",21.99,"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700"]
  ] },
  { name: "Flowering & Decorative Plants", plants: [
    ["fl-1","Anthurium",32.99,"https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700"],
    ["fl-2","Orchid",36.99,"https://images.unsplash.com/photo-1566929510115-5b6f1f5b8f5c?w=700"],
    ["fl-3","African Violet",17.99,"https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"],
    ["fl-4","Calathea",28.50,"https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700"],
    ["fl-5","Monstera Deliciosa",39.99,"https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700"],
    ["fl-6","Golden Pothos",21.00,"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700"]
  ] }
].map(category => ({ ...category, plants: category.plants.map(([id,name,price,image]) => ({ id,name,price,image,description:`A beautiful ${name} to bring natural style into your home.` })) }));

export function Navbar({ onNavigate = () => {}, activePage = "plants" }) {
  const cartItems = useSelector(state => state.cart.items);
  const cartQuantity = cartItems.reduce((total,item) => total + item.quantity,0);
  return <nav className="navbar shop-navbar" aria-label="Main navigation">
    <a className="brand" href="#home" onClick={e => {e.preventDefault();onNavigate("home");}}>Paradise Nursery</a>
    <ul className="navbar-links">
      <li><button className={activePage==="home"?"nav-link active":"nav-link"} onClick={()=>onNavigate("home")}>Home</button></li>
      <li><button className={activePage==="plants"?"nav-link active":"nav-link"} onClick={()=>onNavigate("plants")}>Plants</button></li>
      <li><button className={activePage==="cart"?"nav-link active cart-nav-link":"nav-link cart-nav-link"} onClick={()=>onNavigate("cart")}><span aria-hidden="true">🛒</span> Cart <span className="cart-count">{cartQuantity}</span></button></li>
    </ul>
  </nav>;
}

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedToCart,setAddedToCart] = useState({});
  const cartPlantIds = useMemo(()=>new Set(cartItems.map(item=>item.id)),[cartItems]);
  useEffect(() => {
    setAddedToCart(Object.fromEntries(cartItems.map(item => [item.name, true])));
  }, [cartItems]);
  const handleAddToCart = plant => {
    dispatch(addItem(plant));
    setAddedToCart(previous=>({...previous,[plant.name]:true}));
  };
  return <main className="products-section">
    <div className="section-heading"><p className="eyebrow">Find your new favorite</p><h1>Shop our plants</h1><p>Explore our plant collections and find the perfect greenery for your space.</p></div>
    {plantCategories.map(category=><section className="plant-category-section" key={category.name}>
      <h2 className="category-heading">{category.name}</h2>
      <div className="product-grid">{category.plants.map(plant=>{
        const isAdded=Boolean(addedToCart[plant.name]||cartPlantIds.has(plant.id));
        return <article className="product-card" key={plant.id}>
          <img className="product-image" src={plant.image} alt={plant.name} loading="lazy"/>
          <div className="product-info"><h3 className="product-name">{plant.name}</h3><p className="product-description">{plant.description}</p>
            <div className="product-footer"><strong className="product-price">${plant.price.toFixed(2)}</strong>
              <button className="primary-button small-button" onClick={()=>handleAddToCart(plant)} disabled={isAdded}>{isAdded?"Added to Cart":"Add to Cart"}</button>
            </div>
          </div>
        </article>;
      })}</div>
    </section>)}
  </main>;
}
export { plantCategories };
