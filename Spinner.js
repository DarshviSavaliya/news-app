import React, { Component } from 'react'

const Spinner = ()=> {
   
        return (
            <div className="d-flex align-items-center my-3">
                <strong role="status">Loading...</strong>
                <div className ="spinner-border ms-auto" aria-hidden="true"></div>
            </div>
        )
    
}

export default Spinner
