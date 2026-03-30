import React from "react";

const Services = () => {
  return (
    <main className="container">
      <img src="Images/banner.jpg" alt="Développement web" />
      <h1>Mon offre de services</h1>
      <p class="desc">Voici les prestations sur lesquelles je peux intervenir</p>
        <div class="row">
            <section class="col-md-4 border">
              <h2>UX Design</h2>
              <p>L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applicatons mobiles, logiciels
                etc.) en plaçant l'utilisateur au centre des préoccupations. L'objectif est de rendre l'expérience utilisateur
                la plus fluide et agréable possible.
              </p>
            </section>
            <section class="col-md-4 border">
              <h2>Développement Web</h2>
              <p>Le développement des sites Web consiste à créer des sites Internet en utilisant des langages de programmation
                (HTML, CSS, Javascript, PHP, etc.) et des frameworks (Boostrap, React, Angular, etc.)
              </p>
            </section>
            <section class="col-md-4 border">
              <h2>Référencement</h2>
              <p>Le référencement naturel (SEO) est une technique qui consiste à optimiser un site Web pour le faire remonter
                dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum d'utilisateur 
                qualifiés sur le site.
              </p>
            </section>
        </div>
    </main>
  );
};

export default Services;