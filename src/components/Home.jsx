import React from "react";

const Home = () => {
  return (
    <main className="container">
      <div class="position">
        <h1 class="text-light">Bonjour, je suis John Doe</h1>
        <h2 class="desc text-light">Développeur Web full-stack</h2>
      </div>
      <img src="Images/hero-bg.jpg" alt="Développement web" />
        <div class="row">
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
          </article>
        </div>
    </main>
  );
};

export default Home;