import React from "react";

const Portfolio = () => {
  return (
    <main className="container">
      <h1>Portfolio</h1>
      <p class="desc">Bienvenue sur ma page Portfolio</p>
        <div class="row justify-content-center">
          <article class="col-md-6 col-lg-4 mb-5">
            <img src="Images/portfolio/fresh-food.jpg" alt="Fresh Food" />
          </article>
          <article class="col-md-6 col-lg-4 mb-5">
            <img src="Images/portfolio/restaurant-japonais.jpg" alt="Restaurant Akira" />
          </article>
          <article class="col-md-6 col-lg-4 mb-5">
            <img src="Images/portfolio/espace-bien-etre.jpg" alt="Bien-être" />
          </article>
          <article class="col-md-6 col-lg-4 mb-5">
            <img src="Images/portfolio/seo.jpg" alt="SEO" />
          </article>
          <article class="col-md-6 col-lg-4 mb-5">
            <img src="Images/portfolio/coder.jpg" alt="API" />
          </article>
          <article class="col-md-6 col-lg-4 mb-5">
            <img src="Images/portfolio/screens.jpg" alt="Maquette" />
          </article>
        </div>
    </main>
  );
};

export default Portfolio;