import React from "react";

const Contact = () => {
  return (
	<main className="container">
		<h1>Contact</h1>
	  	<p class="desc">Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact</p>
			<div class="row border">
				<div class="col-md-6">
        			<h2>Formulaire de contact</h2>
        				<form action="../public/index.html" method="post">
							<div class="mb-3">
					    		<label for="nom" class="form-label">Votre nom (*)</label>
					    		<input type="text" class="form-control" id="nom" required/>
					  		</div>
							<div class="mb-3">
					    		<label for="email" class="form-label">Votre adresse email (*)</label>
					    		<input type="email" class="form-control" id="email" required/>
					  		</div>
							<div class="mb-3">
					    		<label for="phone" class="form-label">Votre numéro de téléphone (*)</label>
					    		<input type="tel" class="form-control" id="phone" required/>
					  		</div>
							<div class="mb-3">
					    		<label for="subject" class="form-label">Sujet (*)</label>
					    		<input type="text" class="form-control" id="subject" required/>
					  		</div>
							<div class="mb-3">
								<label for="message" class="form-label">Votre message (*)</label>
								<textarea rows="7" cols="50" class="form-control" id="message" required></textarea>
							</div>
							<div class="desc mb-3">
								<button type="submit" class="btn btn-info text-light">Envoyer</button>
							</div>
						</form>
      			</div>
      			<article class="col-md-6">
        			<h2>Mes Coordonnées</h2>
        				<address>
          					<h3>John Doe</h3>
          					<p>40 rue Laure Diebold<br></br>69009 Lyon, France
          					<br></br>1020304050
							<br></br>john.doe@gmail.com</p>
        				</address>
						<iframe title="Adresse John Doe" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.627152462177!2d4.796403976729715!3d45.77866197108085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1774866811347!5m2!1sfr!2sfr" width="100%" height="400" referrerpolicy="no-referrer-when-downgrade"></iframe>
      			</article>
	  		</div>
    </main>
  );
};

export default Contact;