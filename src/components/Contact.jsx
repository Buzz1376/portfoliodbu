import React from "react";

const Contact = () => {
  return (
    <main className="contactcontain">
      <div class="col-md-6">
        <h1>Formulaire de contact</h1>
        <form action="./Codage-Bootstrap.html" method="post">
						<div class="mb-3">
					    <label for="nom" class="form-label">Votre nom (*)</label>
					    <input type="text" class="form-control" id="nom" required/>
					  </div>
						<div class="mb-3">
					    <label for="email" class="form-label">Votre email (*)</label>
					    <input type="email" class="form-control" id="email" required/>
					  </div>
						<div class="mb-3">
					    <label for="phone" class="form-label">Votre numéro de téléphone (*)</label>
					    <input type="tel" class="form-control" id="phone" required/>
					  </div>
						<div class="mb-3">
							<label for="message" class="form-label">Votre message (*)</label>
							<textarea rows="4" cols="50" class="form-control" id="message" required></textarea>
						</div>
						<button type="submit" class="btn btn-info text-light">Envoyer</button>
					</form>
      </div>
      <div class="col-md-6">
        <h1>Mes Coordonnées</h1>
        <address>
          <h2>John Doe</h2>
          <p>40 rue Laure Diebold, 69009 Lyon, France</p>
          <p>Téléphone : 1020304050</p>
        </address>
      </div>
    </main>
  );
};

export default Contact;