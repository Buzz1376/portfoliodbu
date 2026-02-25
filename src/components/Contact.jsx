import React from "react";

const Contact = () => {
  return (
	<main className="container">
		<h1>Contact</h1>
	  	<p class="desc">Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact</p>
			<div class="row">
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
								<textarea rows="4" cols="50" class="form-control" id="message" required></textarea>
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
          					<p>40 rue Laure Diebold, 69009 Lyon, France</p>
          					<p>1020304050</p>
							<p>john.doe@gmail.com</p>
        				</address>
						<iframe title="Adresse John Doe" src="https://www.google.com/maps/place/40+Rue+Laure+Diebold,+69009+Lyon/@45.778662,4.7963986,17z/data=!3m1!4b1!4m6!3m5!1s0x47f4eb65edac5b3f:0xe01c47049cb2e2b9!8m2!3d45.778662!4d4.7989789!16s%2Fg%2F11c24790th?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D" width="100%" height="400" referrerpolicy="no-referrer-when-downgrade"></iframe>
      			</article>
	  		</div>
    </main>
  );
};

export default Contact;