// Données des trajets
const ridesData = [
    {
        departure: 'Gare Cornavin',
        arrival: 'Campus Biotech',
        time: '08:15',
        driver: { initials: 'SM', name: 'Sophie M.', status: 'Étudiante • HES-SO', gender: 'femme' },
        seats: 2,
        passengerPreference: 'femmes'
    },
    {
        departure: 'Carouge',
        arrival: 'Uni Dufour',
        time: '09:00',
        driver: { initials: 'AL', name: 'Alex L.', status: 'Doctorant • UNIGE', gender: 'mixte' },
        seats: 3,
        passengerPreference: 'tous'
    },
    {
        departure: 'Lancy',
        arrival: 'EPFL (Lausanne)',
        time: '07:30',
        driver: { initials: 'MK', name: 'Marie K.', status: 'Professeure • HES-SO', gender: 'femme' },
        seats: 1,
        passengerPreference: 'femmes'
    },
    {
        departure: 'Plainpalais',
        arrival: 'Campus Biotech',
        time: '08:45',
        driver: { initials: 'TC', name: 'Thomas C.', status: 'Étudiant • UNIGE', gender: 'homme' },
        seats: 2,
        passengerPreference: 'tous'
    }
];

// Domaines universitaires autorisés
const allowedDomains = [
    'unige.ch',
    'etu.unige.ch',
    'hesge.ch',
    'etu.hesge.ch',
    'hepia.hesge.ch',
    'heg.ch',
    'epfl.ch'
];

// Fonction pour vérifier l'email universitaire
function isValidUniversityEmail(email) {
    const domain = email.split('@')[1];
    return allowedDomains.some(allowedDomain => 
        domain === allowedDomain || domain.endsWith('.' + allowedDomain)
    );
}

// Fonction pour créer une carte de trajet
function createRideCard(ride) {
    return `
        <div class="ride-card" data-preference="${ride.passengerPreference}">
            <div class="ride-header">
                <div class="ride-route">
                    <div class="route-point">
                        <span class="route-dot start"></span>
                        <span class="route-location">${ride.departure}</span>
                    </div>
                    <div class="route-line"></div>
                    <div class="route-point">
                        <span class="route-dot end"></span>
                        <span class="route-location">${ride.arrival}</span>
                    </div>
                </div>
                <div class="ride-time">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M8 5v3l2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    ${ride.time}
                </div>
            </div>
            <div class="ride-info">
                <div class="driver-info">
                    <div class="driver-avatar">${ride.driver.initials}</div>
                    <div class="driver-details">
                        <span class="driver-name">${ride.driver.name}</span>
                        <span class="driver-status">${ride.driver.status}</span>
                    </div>
                </div>
                <div class="ride-meta">
                    <span class="ride-seats">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M3 14C3 11.7909 5.23858 10 8 10C10.7614 10 13 11.7909 13 14" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${ride.seats} place${ride.seats > 1 ? 's' : ''}
                    </span>
                    <span class="ride-preference">
                        ${ride.passengerPreference === 'femmes' ? '♀ Passagères uniquement' : 'Ouvert à tous'}
                    </span>
                </div>
            </div>
            <div class="ride-contribution">
                <div class="contribution-badge">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 14A6 6 0 108 2a6 6 0 000 12z" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M5.5 8L7 9.5L10.5 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Contribution libre au bon vouloir</span>
                </div>
            </div>
            <button class="btn-book">Réserver</button>
        </div>
    `;
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Afficher les trajets
    const ridesContainer = document.getElementById('rides-container');
    if (ridesContainer) {
        ridesContainer.innerHTML = ridesData.map(ride => createRideCard(ride)).join('');
    }

    // Gestion des onglets
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.search-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            this.classList.add('active');

            const tabName = this.getAttribute('data-tab');
            const content = document.getElementById(tabName + '-content');
            if (content) {
                content.classList.add('active');
            }
        });
    });

    // Gestion du filtre par genre
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');
            const rideCards = document.querySelectorAll('.ride-card');

            rideCards.forEach(card => {
                const preference = card.getAttribute('data-preference');
                if (filter === 'tous') {
                    card.classList.remove('hidden');
                } else if (filter === 'femmes') {
                    if (preference === 'femmes' || preference === 'tous') {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    });

    // Définir la date minimale à aujourd'hui
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
        input.value = today;
    });

    // Gestion du formulaire de recherche
    const searchForm = document.querySelector('#recherche-content .search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const depart = document.getElementById('depart').value;
            const arrivee = document.getElementById('arrivee').value;
            const date = document.getElementById('date').value;
            const passagers = document.getElementById('passagers').value;
            const genderPref = document.getElementById('gender-pref').value;

            let message = `Recherche de trajets:\n\nDépart: ${depart}\nArrivée: ${arrivee}\nDate: ${date}\nPassagers: ${passagers}`;
            if (genderPref === 'femmes') {
                message += '\nPréférence: Conductrices uniquement';
            }
            message += '\n\nCette fonctionnalité sera disponible dans la version complète.';
            
            alert(message);
        });
    }

    // Gestion du formulaire de proposition
    const proposeForm = document.querySelector('#proposer-content .search-form');
    if (proposeForm) {
        proposeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const departProp = document.getElementById('depart-prop').value;
            const arriveeProp = document.getElementById('arrivee-prop').value;
            const dateProp = document.getElementById('date-prop').value;
            const heureProp = document.getElementById('heure-prop').value;
            const places = document.getElementById('places').value;
            const passengerPref = document.getElementById('passenger-pref').value;

            let message = `Trajet proposé:\n\nDépart: ${departProp}\nArrivée: ${arriveeProp}\nDate: ${dateProp}\nHeure: ${heureProp}\nPlaces: ${places}`;
            if (passengerPref === 'femmes') {
                message += '\nPassagères uniquement';
            }
            message += '\nContribution: Libre au bon vouloir';
            message += '\n\nVotre trajet sera publié après vérification de votre compte.';
            
            alert(message);
        });
    }

    // Gestion des boutons de réservation
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-book')) {
            const card = e.target.closest('.ride-card');
            const driverName = card.querySelector('.driver-name').textContent;
            const departure = card.querySelectorAll('.route-location')[0].textContent;
            const arrival = card.querySelectorAll('.route-location')[1].textContent;
            const time = card.querySelector('.ride-time').textContent.trim();
            const preference = card.querySelector('.ride-preference').textContent;

            alert(`Réservation:\n\nConducteur: ${driverName}\nTrajet: ${departure} → ${arrival}\nHeure: ${time}\n${preference}\nContribution: Au bon vouloir\n\nVous serez redirigé vers la messagerie pour confirmer votre réservation.`);
        }
    });

    // Défilement fluide pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.ride-card, .step-card, .benefit-card, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Gestion des modales
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const loginBtn = document.querySelector('.btn-secondary');
    const signupBtn = document.querySelector('.btn-primary');
    const closeBtns = document.querySelectorAll('.modal-close');

    // Ouvrir modal de connexion
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.classList.add('show');
        });
    }

    // Ouvrir modal d'inscription
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.classList.add('show');
        });
    }

    // Ouvrir modal d'inscription depuis CTA
    document.querySelectorAll('.btn-large.primary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.classList.add('show');
        });
    });

    // Fermer les modales
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            loginModal.classList.remove('show');
            signupModal.classList.remove('show');
        });
    });

    // Fermer en cliquant en dehors
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.classList.remove('show');
        }
        if (e.target === signupModal) {
            signupModal.classList.remove('show');
        }
    });

    // Basculer entre login et signup
    document.getElementById('show-signup').addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.classList.remove('show');
        signupModal.classList.add('show');
    });

    document.getElementById('show-login').addEventListener('click', function(e) {
        e.preventDefault();
        signupModal.classList.remove('show');
        loginModal.classList.add('show');
    });

    // Gestion du formulaire de connexion
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        if (!isValidUniversityEmail(email)) {
            alert('❌ Veuillez utiliser une adresse email universitaire valide (@unige.ch, @hesge.ch, @epfl.ch, etc.)');
            return;
        }

        alert(`✅ Connexion réussie !\n\nEmail: ${email}\n\nVous seriez maintenant redirigé vers votre tableau de bord.`);
        loginModal.classList.remove('show');
    });

    // Gestion du formulaire d'inscription
    document.getElementById('signup-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const prenom = document.getElementById('signup-prenom').value;
        const nom = document.getElementById('signup-nom').value;
        const email = document.getElementById('signup-email').value;
        const etablissement = document.getElementById('signup-etablissement').value;
        const statut = document.getElementById('signup-statut').value;
        const genre = document.getElementById('signup-genre').value;
        const password = document.getElementById('signup-password').value;
        const passwordConfirm = document.getElementById('signup-password-confirm').value;
        const terms = document.getElementById('signup-terms').checked;

        // Vérifications
        if (!isValidUniversityEmail(email)) {
            alert('❌ Veuillez utiliser une adresse email universitaire valide.\n\nDomaines acceptés: @unige.ch, @hesge.ch, @epfl.ch, etc.');
            return;
        }

        if (password !== passwordConfirm) {
            alert('❌ Les mots de passe ne correspondent pas.');
            return;
        }

        if (password.length < 6) {
            alert('❌ Le mot de passe doit contenir au moins 6 caractères.');
            return;
        }

        if (!terms) {
            alert('❌ Vous devez accepter les conditions d\'utilisation.');
            return;
        }

        let message = `✅ Compte créé avec succès !\n\n`;
        message += `Nom: ${prenom} ${nom}\n`;
        message += `Email: ${email}\n`;
        message += `Établissement: ${etablissement}\n`;
        message += `Statut: ${statut}\n`;
        if (genre) {
            message += `Genre: ${genre}\n`;
        }
        message += `\n📧 Un email de vérification a été envoyé à votre adresse universitaire.\n\n`;
        message += `Vous pourrez vous connecter après avoir vérifié votre email.`;

        alert(message);
        signupModal.classList.remove('show');
    });
});
