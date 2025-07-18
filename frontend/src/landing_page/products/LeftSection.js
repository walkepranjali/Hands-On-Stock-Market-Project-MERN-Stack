import React from 'react'
function LeftSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return ( 
        <div className="container ">
            <div className="row">
                <div className="col-7 p-3">
                    <img src={imageURL} ></img>
                </div>
               
                <div className="col-5 p-5 ">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                   <div>
                     <a href={tryDemo} style={{textDecoration:"none", margin:'10px'}}>Try Demo<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <a href={learnMore} style={{marginLeft:"150px", textDecoration:"none"}}>Learn More<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                   </div>
                    <div className="mt-3">
                        <a href={googlePlay}><img src="media\images\googlePlayBadge.svg"></img></a>
                    <a href={appStore}style={{marginLeft:"80px"}}><img src="media\images\appstoreBadge.svg"></img></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;