
import React from "react";
import headerImage from '../../src/assets/thumbnail1.png'
import classes from "./Header.module.css";
import HeaderCart from "./HeaderCart";



const Header=(props)=>{


    return(

        <React.Fragment>
  <header  className={classes.header}>
    <h1>ReactMeals</h1>
<HeaderCart onClick={props.onShowCart}></HeaderCart>
  </header>
<div className={classes["main-image"]}>
<img src={headerImage} alt="" />

</div>

        </React.Fragment>
    )
}


export default Header;