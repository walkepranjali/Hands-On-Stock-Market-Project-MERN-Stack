import React from 'react'
function Universe() {
    return ( 
        <div className="container">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className="row p-3 fs-8 m-5">
                <div className="col-4 text-center ">
                    <img src="media\images\zerodhaFundhouse.png"style={{width:'60%',fontSize:'14px'}}></img>
                    <p className='text-center text-muted mt-5'>Our asset management venture
that is creating simple and transparent index
funds to help you save for your goals.
</p>
                </div>
                <div className="col-4 text-center">
                    <img src="media\images\sensibullLogo.svg"style={{width:'60%',fontSize:'14px'}}></img>
                    <p className='text-center text-muted mt-5'>Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.
</p>
                </div>
                <div className="col-4 text-center">
                    <img src="media\images\sensibullLogo.svg"style={{width:'60%',fontSize:'14px'}}></img>
                    <p className="text-center text-muted mt-5">Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
</p>
                </div>
            </div>
            <div className="row m-5 p-5">
                <div className="col-4 text-center">
                    <img src="media\images\streakLogo.png"style={{width:'40%',fontSize:'14px'}}></img>
                    <p className="text-center text-muted mt-5">Systematic trading platform
that allows you to create and backtest
strategies without coding.
</p>
                </div>
                <div className="col-4 text-center">
                    <img src="media\images\smallcaseLogo.png"style={{width:'60%',fontSize:'14px'}}></img>
                    <p className="text-center text-muted mt-5">Thematic investing platform
that helps you invest in diversified
baskets of stocks on ETFs.</p>
                </div>
                <div className="col-4 text-center">
                    <img src="media\images\dittoLogo.png "style={{width:'40%',fontSize:'14px'}}></img>
                    <p className="text-center text-muted mt-5">Personalized advice on life
and health insurance. No spam
and no mis-selling.</p>
                </div>
            </div>
            <div className="row">
             <button className="p-2 btn btn-primary fs-5 mb-5" style={{width:"25%",margin:"0 auto"}}>Sign up for free </button>

            </div>
        </div>
     );
}

export default Universe;