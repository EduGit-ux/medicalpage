// Registrar Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log("Service Worker registrado"))
      .catch(err => console.error(err));
  }
  
  const boton = document.getElementById("activar");
  
  boton.addEventListener("click", async () => {
   const permiso = await Notification.requestPermission();


    navigator.serviceWorker.ready.then(reg => {
      reg.showNotification("Prueba inmediata 🚀", {
        body: "Esta es una notificación de prueba",
        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827349.png"
      });
    });
  

  
     if (permiso !== "granted") {
       alert("Debes permitir notificaciones");
       return;
     }
  
    // alert("Notificaciones activadas. Se enviará a las 8:00 AM.");
  
    // iniciarProgramador();
  });
  
  function iniciarProgramador() {
  
    setInterval(() => {
  
      const ahora = new Date();
      const horas = ahora.getHours();
      const minutos = ahora.getMinutes();
  
      // Verificar si es 8:00 AM
      if (horas === 12 && minutos === 28) {
  
        const hoy = ahora.toDateString();
        const ultimaNotificacion = localStorage.getItem("ultimaNotificacion");
  
        if (ultimaNotificacion !== hoy) {
  
          navigator.serviceWorker.ready.then(reg => {
            reg.showNotification("Buenos días ☀️", {
              body: "Son las 8:00 AM. ¡Que tengas un excelente día!",
              icon: "https://cdn-icons-png.flaticon.com/512/1827/1827349.png"
            });
          });
  
          localStorage.setItem("ultimaNotificacion", hoy);
        }
      }
  
    }, 60000); // revisar cada minuto
  }