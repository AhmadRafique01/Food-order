import classes from "./MealsItem.module.css"
 import MealItemForm from "./MealItemForm"
import { useContext } from "react"
import CartContext from "../../../store/cart-context"

const MealsItem=props=>{

const price=`$${props.price.toFixed(2)}`
const addCrtx=useContext(CartContext)
const  addToCartHandler=amount=>{
  addCrtx.addItem({

    amount:amount,
    id:props.id,
    price:props.price,
    name:props.name,

  });
}

return(
<li className={classes.meal}>
<div >
    <h3 >{props.name}</h3>
    <div className={classes.description}>{props.description}</div>
    <div className={classes.price}>{price}</div>
</div>
<div>
<MealItemForm onAddToCart={addToCartHandler}></MealItemForm>
</div>

</li>

)

}


export default MealsItem;