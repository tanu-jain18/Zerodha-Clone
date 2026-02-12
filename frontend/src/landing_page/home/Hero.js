import React from 'react';
function Hero () {
    return ( 
        <div className = "Cantainer p-5 mb-5" >
            <div className="Row text-center">
                <img src="Media/Images/images/homeHero.png" alt="HeroImage" classname="mb-5"/>
                <h1 className="mt-5">Invest in Everything</h1>
                <p> Online platform to invest in stocks,derivatives mutuval funds and more</p>
                <button className='p-3 btn btn-primary mb-5'fs-5 style={{width:"20%", margin:"0 auto"}}> Sign Up Now</button>
             
             </div>
        </div>
     );
}

export default Hero;