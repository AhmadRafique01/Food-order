import { useReducer } from "react";
import CartContext from "./cart-context";


  const defaultCartState={
items:[],
totalAmount:0,

  }

const cartReducer=(state,action)=>{

    if(action.type==="ADD"){

        const updatedItems=state.items.concate(action.item);
        const updatedTotalAmount=state.totalAmount+action.item.price*action.item.amount;
        return {updatedItems,updatedTotalAmount}
    }
return defaultCartState;



}



const CartProvider=props=>{

    const [cartState,dispatchCart]=useReducer(cartReducer,defaultCartState)

const addItemToCartHanlder=(item)=>{

  dispatchCart({type:"ADD",item:item})
}

const removeItemToCartHandler=(id)=>{

dispatchCart({type:"REMOVE",id:id})

}

    const cartContext={
        items:cartState,
        totalAmount:cartState.totalAmount,
        addItem:addItemToCartHanlder,
        removeItem:removeItemToCartHandler,
    }

    return <CartContext.Provider value={cartContext}>
   {props.children}


    </CartContext.Provider>
}


export default CartProvider;