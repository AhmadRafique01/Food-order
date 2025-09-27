import Card from '../UI/Card.jsx';
import classes from './MealsAvailable.module.css';
import MealsItem from './MealsItme/MealsItem.jsx';
import React from "react";
const Dummay_meals=[{
id:"m1",
name:"sushi",
description:"this is amzing desh ",
price:22.34,

},

{id:"m2",
name:"sushi2",
description:"this is amzing desh ",
price:22.34,


},

{
    id:"m3",
    name:"sushi",
    description:"this is amzing desh ",
    price:22.34,
    
    },
    
    {id:"m4",
    name:"sushi2",
    description:"this is amzing desh ",
    price:22.34,
    
    
    },
]




const MealsAvailable=()=>{

const   mealsList=Dummay_meals.map((meal)=>{

 return <MealsItem key={meal.id} id={meal.id} name={meal.name} price={meal.price} description={meal.description}/>
})

    return(

<section className={classes.meals}>
     
     <ul><Card>{mealsList}
     </Card>
        </ul>
        </section>
    )
}

export default MealsAvailable;