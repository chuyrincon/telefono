document.addEventListener("DOMContentLoaded", function () {
    const pantalla = document.getElementById("pantalla");
    const teclas = document.querySelectorAll(".tecla");
    const btnBorrar = document.getElementById("borrar");
    const btnLimpiar = document.getElementById("limpiar");
  
    const mapa = {
      "1": ["  "],
      "2": ["A", "B", "C"],
      "3": ["D", "E", "F"],
      "4": ["G", "H", "I"],
      "5": ["J", "K", "L"],
      "6": ["M", "N", "O"],
      "7": ["P", "Q", "R", "S"],
      "8": ["T", "U", "V"],
      "9": ["W", "X", "Y", "Z"]

    };
  
    var ultimaTecla = null;
    var contador = 0;
    var timer;
  
    teclas.forEach(tecla => {
      tecla.addEventListener("click", () => {
        const numero = tecla.textContent.trim().slice(-1);
  
        if (mapa[numero]) {
          // Si se presiona la misma tecla varias veces
          if (ultimaTecla === numero) {
            contador = (contador + 1) % mapa[numero].length;
            pantalla.textContent = pantalla.textContent.slice(0, -1);
          } else {
            contador = 0;
          }
          pantalla.textContent += mapa[numero][contador];
          ultimaTecla = numero;
  
          clearTimeout(timer);
          timer = setTimeout(() => ultimaTecla = null, 1000); // reinicio después de 1s
        } else {
          // Números o símbolos sin letras
          pantalla.textContent += numero;
          ultimaTecla = null;
        }
      });
    });
  
    // Borrar último carácter
    btnBorrar.addEventListener("click", () => {
      pantalla.textContent = pantalla.textContent.slice(0, -1);
    });
  
    // Limpiar todo
    btnLimpiar.addEventListener("click", () => {
      pantalla.textContent = "";
    });

  });
  

