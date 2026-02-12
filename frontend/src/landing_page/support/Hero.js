import React from "react";
function Hero() {
  return (
    <section className="container-fluid" id="supportHero">

      <div className=" p-3 " id="supportWrapper">
        <h4> Support Portal</h4>
        <a href= "">Track tickets</a>
      </div>
      <div className="row  p-5 m-5 " >
        <div className="col-6  p-5 " > 
        <h1 className="fs-3">Search for an answer or browse help topics to create a ticket </h1>
        <input placeholder="Eg, how do i activate F60" /><br />
        <a href="">Track account Opening</a>
        <a href=""> Track Segment activation</a>
         <a href="">Intraday margins</a>
        <a href="">Intraday  user manual</a>
    
        </div>
         <div className="col-6  p-5 " > 
        <h4> Support Featured</h4>
        <ul>
          <li><a href="">Current Takeovers and Delisting -January 2024</a></li>
          <li><a href=""> latest Intraday leverages-MIS & CO</a></li>
        </ul>
        
        
        
    </div>
      </div>
    </section>
  );
}

export default Hero;
