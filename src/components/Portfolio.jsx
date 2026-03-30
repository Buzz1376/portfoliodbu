import React from "react";

const Portfolio = () => {
  return (
    <main className="container">
      <img src="Images/banner.jpg" alt="Développement web" />
      <h1>Portfolio</h1>
      <p class="desc border-bottom">Voici quelques-unes de mes réalisations.</p>
        <div class="row justify-content-center">
          <article class="desc col-md-6 col-lg-4 mb-5 border">
            <img src="Images/portfolio/fresh-food.jpg" alt="Fresh Food" />
            <h2 class="desc">Fresh Food</h2>
            <p class="desc">Site de vente de produits frais en ligne</p>
            <button class="btn btn-info text-light">Voir le site</button>
          </article>
          <article class="desc col-md-6 col-lg-4 mb-5 border">
            <img src="Images/portfolio/restaurant-japonais.jpg" alt="Restaurant Akira" />
            <h2 class="desc">Restaurant Akira</h2>
            <p class="desc">Site de vente de produits frais en ligne</p>
            <button class="btn btn-info text-light">Voir le site</button>
          </article>
          <article class="desc col-md-6 col-lg-4 mb-5 border">
            <img src="Images/portfolio/espace-bien-etre.jpg" alt="Bien-être" />
            <h2 class="desc">Espace Bien-être</h2>
            <p class="desc">Site de vente de produits frais en ligne</p>
            <button class="btn btn-info text-light">Voir le site</button>
          </article>
          <article class="desc col-md-6 col-lg-4 mb-5 border">
            <img src="Images/portfolio/seo.jpg" alt="SEO" />
            <h2 class="desc">SEO</h2>
            <p class="desc">Amélioration du référencement d'un site e-commerce</p>
            <button class="btn btn-info text-light">Voir le site</button>
          </article>
          <article class="desc col-md-6 col-lg-4 mb-5 border">
            <img src="Images/portfolio/coder.jpg" alt="API" />
            <h2 class="desc">Création d'une API</h2>
            <p class="desc">Création d'une AP RESTFULL publique</p>
            <button class="btn btn-info text-light">Voir le site</button>
          </article>
          <article class="desc col-md-6 col-lg-4 mb-5 border">
            <img src="Images/portfolio/screens.jpg" alt="Maquette" />
            <h2 class="desc">Maquette d'un site Web</h2>
            <p class="desc">Création du prototype d'un site</p>
            <button class="btn btn-info text-light">Voir le site</button>
          </article>
        </div>
    </main>
  );
};

export default Portfolio;