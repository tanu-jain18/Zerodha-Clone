import React from "react";
function Universe() {
  return (
    <div className="container p-8">
      <div className="row text-center">
        <h1>The Zerodha Universe </h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/Images/images/zerodhaFundhouse.png" />
          <p className="text-small text-muted">Our asset management venture
             that is creating simple and transparent index
              funds to help you save your goals</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media\Images\images\sensibullLogo.svg" />
          <p className="text-small text-muted">options trading platform that lets you
             create startegies, analyze postions, and examine
              data points like open interst,FII/DII, and more</p>
        </div>
        <div className="col-4 p-3 mt-5 ">
          <img src="media\Images\images\streakLogo.png" />
          <p className="text-small text-muted">Systematic trading platform
             that allows you to create and backtest
              startegies without codin
              </p>
        </div>
          <div className="col-4 p-3 mt-5">
          <img src="media/Images/images/smallcaseLogo.png" />
          <p className="text-small text-muted">Thematic investment platform
            that helps you invest in diversified
             baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/Images/images/goldenpiLogo.png" />
          <p className="text-small text-muted">Investment reserach platform
             that offers detailed insights on stocks, 
             sectors, supply chains, and more</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/Images/images/dittoLogo.png" />
          <p className="text-small text-muted">personalized advice on life
             and health insurance,No spam
              and no mis-selling</p>
        </div>
         
      </div>
    </div>
  );
}

export default Universe;
