import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./Section.css";
function Sectionfile() {
  return (
    <div>
      <section className="bg-light p-5">
        <div className="container-fluid">
          <h2> PRODUCTS</h2>
          <div className="row">
            <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/ValentineRose.avif" alt="bouguet1" className="img-fluid" />
                <h3 >Valentine Rose</h3>
                <p>Rs:3000</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/PinkGold.webp" alt="bouguet1" className="img-fluid" />
                <h3 >Pink Gold</h3>
                <p>Rs:2500</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/Classic-Valentine-Bunch_400x.webp" alt="bouguet1" className="img-fluid" />
                <h3 >Classic Valentine</h3>
                <p>Rs:3000</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/PinkRose.webp" alt="bouguet1" className="img-fluid" />
                <h3 >Pink Rose</h3>
                <p>Rs:2000</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>   
          </div>
          <div className="row">
            <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/OrangeLily.webp" alt="bouguet1" className="img-fluid" />
                <h3 >Orange Lily</h3>
                <p>Rs:4500</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/MixedRose.webp" alt="bouguet1" className="img-fluid" />
                <h3 >Mixed Rose</h3>
                <p>Rs:4000</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/RedRose.avif" alt="bouguet1" className="img-fluid" />
                <h3 >Red Rose</h3>
                <p>Rs:5000</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div> 
            <div className="col-md-3">
              <div className="card p-3">
                <img src ="src/assets/Valentine_mix_bunch_400x.avif" alt="bouguet1" className="img-fluid" />
                <h3 >Valentine Mix Rose</h3>
                <p>Rs:5000</p>               
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div> 
          </div>
        </div>
      </section>
    </div>
  );
}

export default Sectionfile;