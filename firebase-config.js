/* Conexión a Firebase de Two Design (misma base que el admin y dashboard).
   PARA CADA BODA cambia: defaultEventId (único por boda) y pareja.
   La clave de los novios se crea desde el admin (Panel de novios → Clave de los novios). */
const firebaseConfig = {
  apiKey: "AIzaSyAqOZQ5YFOdhL6dblHI5wIx10m6n4xt2Fg",
  authDomain: "buenosdeseos-twodesign.firebaseapp.com",
  databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
  projectId: "buenosdeseos-twodesign",
  storageBucket: "buenosdeseos-twodesign.firebasestorage.app",
  messagingSenderId: "577908051871",
  appId: "1:577908051871:web:27fbd4e06b3d18da14b7aa"
};

const config = {
  event: {
    defaultEventId: "elenaygabriel2027",
    databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
    eventIdParam: "eventId",
    legacyFallback: { read: false, write: false, subscribe: false }
  },
  panel: {
    /* Huella de la clave de respaldo de los novios (solo se usa si no se ha creado una desde el admin) */
    claveHash: "8d79c89910b1fc2172f03c5d89f61f35990971b135bded487a6ecce3ac3c6f7d"
  },
  pareja: {
    nombres: "Elena & Gabriel",
    fecha: "24-04-2027",
    fechaVisible: "24.04.2027"
  }
};

window.config = config;
window.firebaseConfig = firebaseConfig;
