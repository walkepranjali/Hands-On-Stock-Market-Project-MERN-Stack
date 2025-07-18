import React from 'react'
function RightSection({imageURL,productName,productDescription,learnMore,KiteConnect}) {
    return ( 
        <div className="container p-5 ">
            <div className="row">
                <div className="col-6 p-5 mb-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <a href={KiteConnect}>Kite Connect<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className="col-6">
                    <img src={imageURL}></img>
                </div>
            </div>
        </div>
     );
}

export default RightSection;