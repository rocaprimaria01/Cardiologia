/* ============================================================
   Configuración de los portales de Cardiología
   - Déjalo SIN firebase para que funcione en MODO LOCAL (los datos
     se guardan solo en este navegador).
   - Llena "firebase" para MODO NUBE (los datos se comparten entre
     el Portal del Doctor y el Portal de Pacientes).
   Súbelo junto a portal_doctor.html y portal_cliente.html.
   ============================================================ */
window.CARDIO_CONFIG = {

  /* Datos del consultorio y del médico (membrete de reportes y recetas).
     También se pueden editar desde el Portal del Doctor → Consultorio. */
  negocio: {
    nombre:  "Consultorio de Cardiología",
    lema:    "Cardiología clínica",
    dir1:    "Domicilio del consultorio",
    dir2:    "Ciudad, Estado, C.P.",
    tel:     "",
    medico:  "Dr. Carlos Alberto Solís Olivares",
    titulo:  "Médico Cardiólogo",
    esp:     "Cardiología",
    cedula:  "",      // cédula profesional
    cedEsp:  ""       // cédula de especialidad
  },

  /* MODO NUBE (opcional). Pega aquí la config de tu proyecto Firebase.
     Déjalo vacío para quedarte en modo local.
  firebase: {
    apiKey: "...",
    authDomain: "tu-proyecto.firebaseapp.com",
    projectId: "tu-proyecto",
    storageBucket: "tu-proyecto.appspot.com",
    messagingSenderId: "...",
    appId: "..."
  }
  */
};
