import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer class="bg-dark text-light p-2">
      <div class="row">
		    <section class="col-md-4">
          <address>
            <h3>John Doe</h3>
              <p>40 rue Laure Diebold, 69009 Lyon, France</p>
              <p><a href="tel:1020304050">1020304050</a></p>
              <p><a href="mailto:john.doe@mail.com">john.doe@mail.com</a></p>
          </address>
        </section>
        <section class="col-md-4">
            <h3>Liens utiles</h3>
              <p>Accueil</p>
              <p>Services</p>
              <p>Portfolio</p>
              <p>Me contacter</p>
              <p>Mentions Légales</p>
        </section>
        <section class="col-md-4">
            <h3>Mes dernières réalisations</h3>
              <p>Fresh Food</p>
              <p>Restaurant Akira</p>
              <p>Espace Bien-être</p>
              <p>SEO</p>
              <p>Création d'une API</p>
              <p>Maquette d'un site</p>
        </section>
      </div>
    </footer>
    );
};

export default Footer;