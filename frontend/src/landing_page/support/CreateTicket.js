import React from 'react'
function CreateTicket() {
    return ( 
        <div className="container">
            <div className="row">
                <p className="text-muted fs-5">To create a ticket, select a relevant topic</p>
            </div>
            <div className="row p-5">
                <div className="col-4 ">
                 <p>   <a href="" style={{textDecoration:"none",fontSize:'20px',color:'black'}}><i class="fa fa-plus-circle" aria-hidden="true"></i>Account Opening</a></p>
                
                   <ul style={{listStyleType:'none'}} className="text-muted">
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Resident individual</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Minor</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Non Resident Indian (NRI)</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Company, Partnership, HUF and LLP</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Glossary</a></li>
                   </ul>
                 
                </div>
                 <div className="col-4">
                    <p>   <a href="" style={{textDecoration:"none",fontSize:'20px',color:'black'}}><i class="fa fa-user-o" aria-hidden="true"></i> Your Zerodha Account</a></p>
                    <ul style={{listStyleType:'none'}} className="text-muted">
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Your Profile</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Account modification</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Client Master Report (CMR) and Depository Participant (DP)</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Nomination</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Transfer and conversion of securities</a></li>
                   </ul>
                 </div>
                  <div className="col-4">
                     <p><a href="" style={{textDecoration:"none",fontSize:'20px',color:'black'}}><i class="fa fa-signal" aria-hidden="true"></i>  Kite</a></p>
                    <ul style={{listStyleType:'none'}} className="text-muted">
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}> IPO</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Trading FAQs</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Charts and orders Margin Trading Facility (MTF) and Margins</a>
</li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Alerts and Nudges</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>General</a></li>
                 </ul>
                  </div>
            </div>
            <div className="row p-5">
                <div className="col-4">
                    <p>   <a href="" style={{textDecoration:"none",fontSize:'20px',color:'black'}} ><i class="fa fa-credit-card" aria-hidden="true"></i>  Funds</a></p>
                    <ul style={{listStyleType:'none'}} className="text-muted">
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Add money</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Withdraw money</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Add bank accounts</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>eMandates</a></li>
                      </ul>
                </div>
                 <div className="col-4">
                    <p>   <a href="" style={{textDecoration:"none",fontSize:'20px',color:'black'}}><i class="fa fa-circle-thin" aria-hidden="true"></i>  Console
</a></p>
                    <ul style={{listStyleType:'none'}} className="text-muted">
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Portfolio</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Corporate actions</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Funds statement</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Reports</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Profile</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Segments</a></li>
                    





                   </ul></div>
                  <div className="col-4">
                    <p>   <a href="" style={{textDecoration:"none",fontSize:'20px',color:'black'}}><i class="fa fa-circle-o-notch" aria-hidden="true"></i> Coin</a></p>
                    <ul style={{listStyleType:'none'}} className="text-muted">
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}> Mutual funds</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>National Pension Scheme (NPS)</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Fixed Deposit (FD)</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Features on Coin</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>Payments and Orders</a></li>
                    <li style={{marginBottom:'10px'}}><a href=""style={{textDecoration:"none"}}>General</a></li>
                   





                   </ul>
                  </div>
            </div>
        </div>
     );
}

export default CreateTicket;