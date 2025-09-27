import React from "react";

import ReactDOM from "react-dom"
import classes from './Mdel.module.css'
const DropBack=(props)=>{


    return <div className={classes.backdrop}  onClick={props.onClose}></div>
}


const ModelOverLay=(props)=>{


    return <div className={classes.model}><div className={classes.content}>{props.children}</div></div>
}


const Model=(props)=>{

const portalElement=document.getElementById("overlay");

    return(


        <React.Fragment>
      {ReactDOM.createPortal(<DropBack onClose={props.onClose}></DropBack>,portalElement)}
   {ReactDOM.createPortal(<ModelOverLay>{props.children}</ModelOverLay>,portalElement)}

   
        </React.Fragment>
    )
}

export default Model;