import react, { useState } from "react"
import Header from "../Components/Layout/Header.jsx";
import Meals from "../Components/Meals/Meals.jsx";
import './App.css';
import Cart from "../Components/Carts/Cart.jsx";
import CartProvider from "../store/Cart-context-provider.jsx";

const App=()=>{
    const [isCartShown,setCartShown]=useState(false);

    const hideCartHandler=()=>{

        setCartShown(false);
    }


    const showCartHandler=()=>{

        setCartShown(true)
    }

    return(

        <CartProvider>
        <div  className="app-main">
      {isCartShown && <Cart onClose={hideCartHandler}></Cart>}
<Header onShowCart={showCartHandler}></Header>
<header ><main><Meals></Meals></main></header>


        </div>
  
        </CartProvider>
     

     
    )
}


export default App; 