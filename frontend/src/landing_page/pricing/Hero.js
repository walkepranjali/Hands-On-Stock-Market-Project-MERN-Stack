import React from 'react'
function Hero() {
    return ( 
        <div className="">
            <div className="row text-center p-5 mt-5">
                <h1>Charges</h1>
                <p className="text-muted fs-5">List of all charges and taxes</p>
                </div>
                <div className="row p-5">
                <div className="col-4 p-5">
                    <img src="media\images\pricing0.svg"style={{width:'65%'}}></img>
                    <h3 className="fs-4">Free equity delivery</h3>
                    <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-4 p-5">
                    <img src="media\images\intradayTrades.svg" style={{width:'65%'}}></img>
                    <h3 className="fs-4">Intraday and F&O trades</h3>
                    <p className="text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-4 p-5">
                    <img src="media\images\pricing0.svg"style={{width:'65%'}}></img>
                    <h3 className="fs-4">Free direct MF</h3>
                    <p className="text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;