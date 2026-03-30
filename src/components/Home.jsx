import React from "react";

const Home = () => {
  return (
    <main className="container">
      <div className="position">
        <h1 class="text-light">Bonjour, je suis John Doe</h1>
        <h2 class="desc text-light">Développeur Web full-stack</h2>
      </div>
      <img src="Images/hero-bg.jpg" alt="Développement web" />
        <div class="row border">
          <article class="col-md-6">
            <h2>A Propos</h2>
            <img src="Images/john-doe-about.jpg" alt="Développement web" />
              <p></p>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
              <p>Rem pariatur ipsa incidunt reprehenderit vero quo nobis dolor vel, 
              officia hic quibusdam labore dignissimos doloremque inventore, quae sapiente beatae? Asperiores, necessitatibus.</p>
          </article>
          <article class="col-md-6">
            <h2>Mes Compétences</h2>
            <div className="skills">
              <div className="RateTxt">HTML</div>
                    <div>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                    </div>
                </div>
            <div className="skills">
              <div className="RateTxt">CSS</div>
                    <div>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                    </div>
              </div>
            <div className="skills">      
              <div className="RateTxt">Javascript</div>
                    <div>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                    </div>
              </div>
            <div className="skills">      
              <div className="RateTxt">PHP</div>
                    <div>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                    </div>
              </div>
              <div className="skills">      
              <div className="RateTxt">React JS</div>
                    <div>
                        <span className="star">&#9733;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                        <span className="star">&#9734;</span>
                    </div>
              </div>
          </article>
        </div>
    </main>
  );
};

export default Home;