
import { useRef, useState } from "react";
import Input from "../../UI/Input";
import classes from "./MealItemForm.module.css"



const MealItemForm=(props)=>{
const [amountIsValid,setAmountisValid]=useState(true);
const amountInputRef=  useRef();


const submitHandler=(event)=>{
event.prevent.default();

const enteredAmount=event.amountInputRef.value;
const enteredAmountNumber=+enteredAmount;

if(enteredAmountNumber.trim().length===0
 ||enteredAmountNumber<1||enteredAmountNumber>5){
 setAmountisValid(false);
 return;
 }
props.onAddToCart(enteredAmount);
}

return(
<form action="" className={classes.form} onSubmit={submitHandler}>

<Input label="Amount"
  input={{
    key:"amount",
    type:"number",
    step:'1',
    min:'1',
    max:'5',
    defaultValue:'1',
    ref:{amountInputRef}
  }}

/>

    <button>+Add</button>
    {!amountIsValid&&<p>Please enter the vaild amount(1-5).</p>}
</form>


)


}


export default MealItemForm;