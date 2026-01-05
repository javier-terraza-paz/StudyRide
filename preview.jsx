import React, { useState } from 'react';

export default function StudyRide() {
  const [activeTab, setActiveTab] = useState('recherche');
  const [genderFilter, setGenderFilter] = useState('tous');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [formData, setFormData] = useState({
    depart: '',
    arrivee: '',
    date: new Date().toISOString().split('T')[0],
    passagers: '1',
    genderPreference: 'tous',
    departProp: '',
    arriveeProp: '',
    dateProp: new Date().toISOString().split('T')[0],
    heureProp: '',
    places: '1',
    driverGender: 'tous',
    passengerGenderPref: 'tous'
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    alert(`Recherche de trajets:\n\nDépart: ${formData.depart}\nArrivée: ${formData.arrivee}\nDate: ${formData.date}\nPassagers: ${formData.passagers}\n\nCette fonctionnalité sera disponible dans la version complète.`);
  };

  const handleProposeSubmit = (e) => {
    e.preventDefault();
    alert(`Trajet proposé:\n\nDépart: ${formData.departProp}\nArrivée: ${formData.arriveeProp}\nDate: ${formData.dateProp}\nHeure: ${formData.heureProp}\nPlaces: ${formData.places}\nPrix: CHF ${formData.prix}\n\nVotre trajet sera publié après vérification de votre compte.`);
  };

  const handleBooking = (driverName, departure, arrival, time) => {
    alert(`Réservation:\n\nConducteur: ${driverName}\nTrajet: ${departure} → ${arrival}\nHeure: ${time}\n\nVous serez redirigé vers la messagerie pour confirmer votre réservation.`);
  };

  const rides = [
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

  const filteredRides = genderFilter === 'tous' 
    ? rides 
    : rides.filter(ride => ride.passengerPreference === 'tous' || ride.passengerPreference === genderFilter);

  return (
    <div className="font-sans text-gray-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
      `}</style>

      {/* Header */}
      <header className="bg-white/95 border-b border-gray-100 sticky top-0 z-50 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 text-[#1a3a52]">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L4 10V22L16 28L28 22V10L16 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M16 16L4 10M16 16L28 10M16 16V28" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span className="font-bold text-xl tracking-tight" style={{fontFamily: "'Crimson Pro', serif"}}>
                StudyRide
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#recherche" className="text-gray-900 hover:text-[#1a3a52] font-medium text-sm transition">Rechercher</a>
              <a href="#proposer" className="text-gray-900 hover:text-[#1a3a52] font-medium text-sm transition">Proposer un trajet</a>
              <a href="#comment" className="text-gray-900 hover:text-[#1a3a52] font-medium text-sm transition">Comment ça marche</a>
              <button onClick={() => setShowLoginModal(true)} className="px-5 py-2 border-2 border-gray-200 rounded-lg hover:border-[#1a3a52] transition font-medium text-sm">
                Se connecter
              </button>
              <button onClick={() => setShowSignupModal(true)} className="px-5 py-2 bg-[#1a3a52] text-white rounded-lg hover:bg-[#0f2438] transition font-semibold text-sm">
                S'inscrire
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600 mb-6 shadow-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 14A6 6 0 108 2a6 6 0 000 12z" stroke="#006633" strokeWidth="1.5"/>
              <path d="M8 5v3l2 2" stroke="#006633" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Réservé à la communauté académique genevoise</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-[#1a3a52] mb-4 tracking-tight leading-tight" style={{fontFamily: "'Crimson Pro', serif"}}>
            Étudier, rouler, partager
          </h1>

          <p className="text-2xl text-gray-600 mb-5 font-medium">
            Plus de rencontres, moins de bouchons
          </p>

          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Le covoiturage exclusif pour les étudiants et le personnel des établissements d'enseignement supérieur de Genève. Partagez vos trajets, réduisez vos coûts et votre empreinte carbone.
          </p>

          {/* Search Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-10 border border-gray-100">
            <div className="flex gap-2 mb-8 border-b-2 border-gray-100">
              <button
                onClick={() => setActiveTab('recherche')}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition relative ${
                  activeTab === 'recherche' ? 'text-[#1a3a52]' : 'text-gray-500'
                }`}
                style={{
                  borderBottom: activeTab === 'recherche' ? '2px solid #1a3a52' : 'none',
                  marginBottom: '-2px'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M12.5 12.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Rechercher un trajet
              </button>
              <button
                onClick={() => setActiveTab('proposer')}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition relative ${
                  activeTab === 'proposer' ? 'text-[#1a3a52]' : 'text-gray-500'
                }`}
                style={{
                  borderBottom: activeTab === 'proposer' ? '2px solid #1a3a52' : 'none',
                  marginBottom: '-2px'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 5v10M5 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Proposer un trajet
              </button>
            </div>

            {activeTab === 'recherche' && (
              <form onSubmit={handleSearchSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Départ</label>
                    <input
                      type="text"
                      name="depart"
                      value={formData.depart}
                      onChange={handleInputChange}
                      placeholder="Ex: Campus Biotech, Gare Cornavin..."
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Arrivée</label>
                    <input
                      type="text"
                      name="arrivee"
                      value={formData.arrivee}
                      onChange={handleInputChange}
                      placeholder="Ex: Uni Dufour, HES-SO..."
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Passagers</label>
                    <select
                      name="passagers"
                      value={formData.passagers}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    >
                      <option value="1">1 passager</option>
                      <option value="2">2 passagers</option>
                      <option value="3">3 passagers</option>
                      <option value="4">4+ passagers</option>
                    </select>
                  </div>
                </div>
                <div className="text-left">
                  <label className="block text-sm font-medium mb-2">Préférence de conducteur·trice</label>
                  <select
                    name="genderPreference"
                    value={formData.genderPreference}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                  >
                    <option value="tous">Pas de préférence</option>
                    <option value="femmes">Conductrices uniquement</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Option de sécurité et confort pour les passagères</p>
                </div>
                <button type="submit" className="w-full px-8 py-4 bg-[#1a3a52] text-white rounded-lg font-semibold hover:bg-[#0f2438] transition transform hover:scale-[1.02]">
                  Rechercher
                </button>
              </form>
            )}

            {activeTab === 'proposer' && (
              <form onSubmit={handleProposeSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Point de départ</label>
                    <input
                      type="text"
                      name="departProp"
                      value={formData.departProp}
                      onChange={handleInputChange}
                      placeholder="Ex: Mon domicile, Gare..."
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Destination</label>
                    <input
                      type="text"
                      name="arriveeProp"
                      value={formData.arriveeProp}
                      onChange={handleInputChange}
                      placeholder="Ex: Campus, Université..."
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <input
                      type="date"
                      name="dateProp"
                      value={formData.dateProp}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Heure de départ</label>
                    <input
                      type="time"
                      name="heureProp"
                      value={formData.heureProp}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Places disponibles</label>
                    <select
                      name="places"
                      value={formData.places}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    >
                      <option value="1">1 place</option>
                      <option value="2">2 places</option>
                      <option value="3">3 places</option>
                      <option value="4">4 places</option>
                    </select>
                  </div>
                  <div className="text-left">
                    <label className="block text-sm font-medium mb-2">Préférence de passager·ère·s</label>
                    <select
                      name="passengerGenderPref"
                      value={formData.passengerGenderPref}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition"
                    >
                      <option value="tous">Ouvert à tous</option>
                      <option value="femmes">Passagères uniquement</option>
                    </select>
                  </div>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0 mt-0.5">
                      <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="#166534" strokeWidth="1.5"/>
                      <path d="M7 10L9 12L13 8" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-green-800 mb-1">Contribution libre</p>
                      <p className="text-xs text-green-700">Les passagers contribuent au bon vouloir selon leurs moyens. Cette approche renforce la solidarité au sein de la communauté académique.</p>
                    </div>
                  </div>
                </div>
                <button type="submit" className="w-full px-8 py-4 bg-[#1a3a52] text-white rounded-lg font-semibold hover:bg-[#0f2438] transition transform hover:scale-[1.02]">
                  Publier le trajet
                </button>
              </form>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="flex justify-center gap-8 flex-wrap text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#006633" strokeWidth="2"/>
                <path d="M9 12L11 14L15 10" stroke="#006633" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Vérification par email universitaire</span>
            </div>
            <div className="flex items-center gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L3 7V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V7L12 2Z" stroke="#006633" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              <span>100% communauté académique</span>
            </div>
            <div className="flex items-center gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="#006633" strokeWidth="2"/>
                <circle cx="12" cy="9" r="2.5" stroke="#006633" strokeWidth="2"/>
              </svg>
              <span>Contribution libre et solidaire</span>
            </div>
          </div>
        </div>
      </section>

      {/* Rides Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1a3a52] text-center mb-3" style={{fontFamily: "'Crimson Pro', serif"}}>
            Trajets disponibles aujourd'hui
          </h2>
          <p className="text-center text-gray-600 mb-8 text-lg">
            Exemples de trajets proposés par la communauté
          </p>

          {/* Gender Filter */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setGenderFilter('tous')}
                className={`px-6 py-2 rounded-md font-medium transition ${
                  genderFilter === 'tous' ? 'bg-white text-[#1a3a52] shadow-sm' : 'text-gray-600'
                }`}
              >
                Tous les trajets
              </button>
              <button
                onClick={() => setGenderFilter('femmes')}
                className={`px-6 py-2 rounded-md font-medium transition ${
                  genderFilter === 'femmes' ? 'bg-white text-[#1a3a52] shadow-sm' : 'text-gray-600'
                }`}
              >
                Conductrices uniquement
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRides.map((ride, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#1a3a52] hover:shadow-xl transition transform hover:-translate-y-1">
                <div className="flex justify-between items-start mb-5 pb-5 border-b border-gray-100">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#006633]"></span>
                      <span className="font-medium">{ride.departure}</span>
                    </div>
                    <div className="w-0.5 h-5 bg-gray-200 ml-1"></div>
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#c8102e]"></span>
                      <span className="font-medium">{ride.arrival}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm font-medium">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    {ride.time}
                  </div>
                </div>

                <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a3a52] text-white flex items-center justify-center font-semibold text-sm">
                      {ride.driver.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{ride.driver.name}</div>
                      <div className="text-xs text-gray-600">{ride.driver.status}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M3 14C3 11.7909 5.23858 10 8 10C10.7614 10 13 11.7909 13 14" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      {ride.seats} place{ride.seats > 1 ? 's' : ''}
                    </div>
                    <div className="text-xs text-gray-600">
                      {ride.passengerPreference === 'femmes' && '♀ Passagères uniquement'}
                      {ride.passengerPreference === 'tous' && 'Ouvert à tous'}
                    </div>
                  </div>
                </div>

                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800 text-xs font-medium">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 14A6 6 0 108 2a6 6 0 000 12z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M5.5 8L7 9.5L10.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Contribution libre au bon vouloir</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBooking(ride.driver.name, ride.departure, ride.arrival, ride.time)}
                  className="w-full px-4 py-3 bg-[#1a3a52] text-white rounded-lg font-semibold hover:bg-[#0f2438] transition"
                >
                  Réserver
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="comment" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1a3a52] text-center mb-12" style={{fontFamily: "'Crimson Pro', serif"}}>
            Comment ça fonctionne ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: 1, title: 'Inscrivez-vous', text: "Créez votre compte avec votre adresse email universitaire (@unige.ch, @hesge.ch, etc.). Votre identité académique est vérifiée automatiquement." },
              { num: 2, title: 'Recherchez ou proposez', text: "Cherchez un trajet qui correspond à vos besoins ou proposez le vôtre. Filtrez par horaire, établissement et préférences de sécurité." },
              { num: 3, title: 'Réservez en toute sécurité', text: "Contactez directement le conducteur via la messagerie intégrée. Confirmez votre place et partagez les détails du trajet." },
              { num: 4, title: 'Voyagez ensemble', text: "Rendez-vous au point de départ convenu. Profitez du trajet pour échanger avec d'autres membres de la communauté académique." }
            ].map((step) => (
              <div key={step.num} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-[#1a3a52] text-white rounded-xl flex items-center justify-center text-2xl font-bold mb-5" style={{fontFamily: "'Crimson Pro', serif"}}>
                  {step.num}
                </div>
                <h3 className="text-xl font-semibold text-[#1a3a52] mb-3" style={{fontFamily: "'Crimson Pro', serif"}}>
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#1a3a52] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { num: '2,500+', label: 'Membres actifs' },
              { num: '150+', label: 'Trajets par semaine' },
              { num: '35%', label: 'Réduction CO₂' },
              { num: '4.8/5', label: 'Satisfaction moyenne' }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold mb-2" style={{fontFamily: "'Crimson Pro', serif"}}>
                  {stat.num}
                </div>
                <div className="text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1a3a52] to-[#0f2438] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4" style={{fontFamily: "'Crimson Pro', serif"}}>
            Prêt à partager vos trajets ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Rejoignez la communauté StudyRide et commencez à voyager de manière plus intelligente, économique et écologique.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => setShowSignupModal(true)} className="px-10 py-4 bg-white text-[#1a3a52] rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
              Créer un compte
            </button>
            <button className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition">
              En savoir plus
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center text-gray-600 text-sm">
            <p>&copy; 2026 StudyRide - Prototype réalisé dans le cadre d'un projet académique</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowLoginModal(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full relative animate-slideUp" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowLoginModal(false)} className="absolute right-6 top-6 text-3xl text-gray-400 hover:text-gray-600 leading-none">
              ×
            </button>
            <h2 className="text-3xl font-bold text-[#1a3a52] mb-2" style={{fontFamily: "'Crimson Pro', serif"}}>Se connecter</h2>
            <p className="text-gray-600 mb-8">Accédez à votre compte StudyRide</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.email.value;
              const allowedDomains = ['unige.ch', 'hesge.ch', 'epfl.ch'];
              const domain = email.split('@')[1];
              if (!allowedDomains.some(d => domain?.includes(d))) {
                alert('❌ Veuillez utiliser une adresse email universitaire valide');
                return;
              }
              alert(`✅ Connexion réussie !\n\nEmail: ${email}\n\nVous seriez maintenant redirigé vers votre tableau de bord.`);
              setShowLoginModal(false);
            }} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Email universitaire</label>
                <input type="email" name="email" placeholder="prenom.nom@unige.ch" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Mot de passe</label>
                <input type="password" placeholder="••••••••" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
              </div>
              <button type="submit" className="w-full px-8 py-4 bg-[#1a3a52] text-white rounded-lg font-semibold hover:bg-[#0f2438] transition">
                Se connecter
              </button>
              <p className="text-center text-gray-600 text-sm mt-4">
                Pas encore de compte ? <button type="button" onClick={() => { setShowLoginModal(false); setShowSignupModal(true); }} className="text-[#1a3a52] font-semibold hover:underline">S'inscrire</button>
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setShowSignupModal(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full relative animate-slideUp my-8" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowSignupModal(false)} className="absolute right-6 top-6 text-3xl text-gray-400 hover:text-gray-600 leading-none">
              ×
            </button>
            <h2 className="text-3xl font-bold text-[#1a3a52] mb-2" style={{fontFamily: "'Crimson Pro', serif"}}>Créer un compte</h2>
            <p className="text-gray-600 mb-8">Rejoignez la communauté StudyRide</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const email = formData.get('email');
              const password = formData.get('password');
              const passwordConfirm = formData.get('passwordConfirm');
              const terms = formData.get('terms');

              const allowedDomains = ['unige.ch', 'hesge.ch', 'epfl.ch'];
              const domain = email.split('@')[1];
              
              if (!allowedDomains.some(d => domain?.includes(d))) {
                alert('❌ Veuillez utiliser une adresse email universitaire valide.\n\nDomaines acceptés: @unige.ch, @hesge.ch, @epfl.ch');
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

              const prenom = formData.get('prenom');
              const nom = formData.get('nom');
              const etablissement = formData.get('etablissement');
              const statut = formData.get('statut');
              const genre = formData.get('genre');

              let message = `✅ Compte créé avec succès !\n\n`;
              message += `Nom: ${prenom} ${nom}\n`;
              message += `Email: ${email}\n`;
              message += `Établissement: ${etablissement}\n`;
              message += `Statut: ${statut}\n`;
              if (genre) message += `Genre: ${genre}\n`;
              message += `\n📧 Un email de vérification a été envoyé à votre adresse universitaire.\n\n`;
              message += `Vous pourrez vous connecter après avoir vérifié votre email.`;
              
              alert(message);
              setShowSignupModal(false);
            }} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Prénom</label>
                  <input type="text" name="prenom" placeholder="Sophie" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nom</label>
                  <input type="text" name="nom" placeholder="Martin" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email universitaire</label>
                <input type="email" name="email" placeholder="prenom.nom@unige.ch" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
                <p className="text-xs text-gray-500 mt-1">Doit être une adresse @unige.ch, @hesge.ch, @epfl.ch</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Établissement</label>
                <select name="etablissement" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition">
                  <option value="">Sélectionnez votre établissement</option>
                  <option value="unige">Université de Genève (UNIGE)</option>
                  <option value="hesge">HES-SO Genève</option>
                  <option value="epfl">EPFL</option>
                  <option value="autre">Autre établissement</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Statut</label>
                <select name="statut" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition">
                  <option value="">Sélectionnez votre statut</option>
                  <option value="etudiant">Étudiant·e</option>
                  <option value="doctorant">Doctorant·e</option>
                  <option value="personnel">Personnel enseignant</option>
                  <option value="administratif">Personnel administratif</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Genre (optionnel)</label>
                <select name="genre" className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition">
                  <option value="">Préfère ne pas préciser</option>
                  <option value="femme">Femme</option>
                  <option value="homme">Homme</option>
                  <option value="autre">Autre</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Pour les préférences de trajets sécurisés</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Mot de passe</label>
                  <input type="password" name="password" placeholder="••••••••" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Confirmer</label>
                  <input type="password" name="passwordConfirm" placeholder="••••••••" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#1a3a52] focus:outline-none transition" />
                </div>
              </div>
              <div className="flex items-start gap-2">
                <input type="checkbox" name="terms" required className="mt-1" />
                <label className="text-sm text-gray-600">
                  J'accepte les <a href="#" className="text-[#1a3a52] hover:underline">conditions d'utilisation</a> et la <a href="#" className="text-[#1a3a52] hover:underline">charte de bonne conduite</a>
                </label>
              </div>
              <button type="submit" className="w-full px-8 py-4 bg-[#1a3a52] text-white rounded-lg font-semibold hover:bg-[#0f2438] transition">
                Créer mon compte
              </button>
              <p className="text-center text-gray-600 text-sm mt-4">
                Déjà un compte ? <button type="button" onClick={() => { setShowSignupModal(false); setShowLoginModal(true); }} className="text-[#1a3a52] font-semibold hover:underline">Se connecter</button>
              </p>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease;
        }
      `}</style>
    </div>
  );
}
