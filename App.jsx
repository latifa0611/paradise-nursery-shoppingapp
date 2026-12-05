import React, { useState } from "react";
import { Provider } from "react-redux";
import "./App.css";
import store from "./store";
import ProductList, { Navbar } from "./ProductList";
import CartItem from "./CartItem";

function LandingPage({onGetStarted}) {
  return <section className="landing-page"><div className="landing-overlay">
    <nav className="navbar landing-navbar"><a className="brand" href="#home">Paradise Nursery</a><span className="tagline">Bring nature home</span></nav>
    <div className="hero-content"><p className="eyebrow">A little more green, every day</p><h1>Welcome to Paradise Nursery</h1><p>Discover beautiful plants that bring calm, color, and life to your space.</p><button className="primary-button" onClick={onGetStarted}>Get Started</button></div>
  </div></section>;
}
function ShoppingApp() {
  const [page,setPage]=useState("home");
  return <main className="nursery-app">{page==="home"?<LandingPage onGetStarted={()=>setPage("plants")}/>:<>
    <Navbar onNavigate={setPage} activePage={page}/>
    {page==="plants"?<ProductList/>:<CartItem onContinue={()=>setPage("plants")}/>}
  </>}</main>;
}
export default function App() { return <Provider store={store}><ShoppingApp/></Provider>; }
