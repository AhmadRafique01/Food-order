import React, { useContext } from "react";
import CartIcon from "../Carts/CartIcon.jsx";
import classes  from "./HeaderCart.module.css";
import CartContext from "../../store/cart-context.jsx";

const HeaderCart=(props)=>{
const cartCtx=useContext(CartContext);
const numbersOfCartItems=cartCtx.items.reduce((curNumber,item)=>{

    return curNumber+item.amount
},0)
return(

    <React.Fragment>
    
<div className={classes.Cart} onClick={props.onClick}>
<span><CartIcon/></span>
<span className={classes.cart_text}>YOU Cart</span>
<span className={classes.cart_count}>{numbersOfCartItems}</span>

</div>


    </React.Fragment>
)


}


export default HeaderCart;