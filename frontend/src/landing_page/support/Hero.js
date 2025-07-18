import React from 'react'
function Hero() {
    return ( 
         <section className="container-fluid" id="supportHero">
            <div className=" p-5  mt-3" id="supportWrapper">
                <h5>Support Portal</h5>
                <a href="">Track tickets</a>
               
            </div>
            <div className="row p-5 pt-0  mb-3">
                <div className="col-6 p-5">
                    <h1 className="fs-4 mb-5">Search for an answer or browse help topics to create a ticket</h1>
                    <input placeholder="
Eg: how do i activate F&O, why is my order getting rejected ...
"/>
<br></br>
                    <a href="">Track account opening</a>
                    <a href=" ">Track segment activation</a>
                    <a href="">Intraday margins</a>
                    <a href="">Kite user manual</a>
                </div>
                <div className="col-6 p-5 ">
                    <h1 className="fs-4 ">Featured</h1>
                    <ol style={{lineHeight:"35px"}}><li><a href="">Quarterly Settlement of Funds - July 2025</a></li>
                    <li><a href=""> 
Exclusion of F&O contracts on 8 securities from August 29, 2025
 </a></li>
                    </ol>
                    
                </div>
            </div>
        </section>

     );
}

export default Hero;