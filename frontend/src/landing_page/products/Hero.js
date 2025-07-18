import React from 'react'

function Hero() {
    return ( 
        <div className="conatiner border-bottom mb-5">
            <div className="row text-center p-5 ">
                <h1 className="mt-5 mb-3" >Zerodha Products</h1>
                <p className="text-muted" style={{fontSize:'18px'}}>Sleek, modern, and intuitive trading platforms</p>
                <p>Check out our <a href="" style={{textDecoration:"none"}}>investment offerings →</a></p>
            </div>
        </div>
     );
}

export default Hero;