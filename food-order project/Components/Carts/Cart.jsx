import Model from "../UI/Model.jsx"
import classes from './Cart.module.css';

const Cart=props=>{

const CartItems=(<ul className={classes.cart_items}>{[{ id:"c1",name:"susshi",amount:2,  price:34,}].map((item)=>{

return <li key={item.id}>{item.name}</li>

})}</ul>);

return(

<Model onClose={props.onClose
}>

{CartItems}
<div className={classes.total}>
<span>Total Amount</span>
<span>344</span>

</div>

<div className={classes.action}>
    <button className={classes.button_alt} onClick={props.onClose}>Close</button>
    <button className={classes.button}>Order</button>
</div>


</Model>

)


}


export default Cart;