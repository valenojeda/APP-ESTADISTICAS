document.addEventListener("DOMContentLoaded", async () => {
  const tablaBody = document.querySelector("#tabla-jugadores tbody");
  const resultadoDiv = document.getElementById("resultado");
  const form = document.getElementById("buscar-form");

  // Función para formatear nombre del club
  function formatearNombreClub(club) {
    return club
      .replace(/([a-z])([A-Z])/g, '$1 $2')  // separa camelCase con espacio
      .split(' ')
      .map(p => p.charAt(0).toUpperCase() + p.slice(1))
      .join(' ');
  }

  let jugadores = [];
  try {
    const response = await fetch('http://localhost:3000/jugadores');
    jugadores = await response.json();
  } catch (error) {
    resultadoDiv.textContent = 'Error al cargar datos de jugadores.';
    resultadoDiv.style.color = 'red';
    return;
  }

  // Mostrar todos los jugadores en la tabla con club formateado
  tablaBody.innerHTML = '';
  jugadores.forEach(j => {
    const clubFormateado = formatearNombreClub(j.club);
    const fila = document.createElement('tr');
    fila.innerHTML = `<td>${j.nombre}</td><td>${clubFormateado}</td>`;
    tablaBody.appendChild(fila);
  });

  // Buscar jugador
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim().toLowerCase();
    const club = document.getElementById("club").value.trim().toLowerCase();

    const jugador = jugadores.find(j =>
      j.nombre.toLowerCase() === nombre &&
      formatearNombreClub(j.club).toLowerCase() === club
    );

    if (jugador) {
      resultadoDiv.innerHTML = `
        <h3>📌 ${jugador.nombre} (${formatearNombreClub(jugador.club)})</h3>
        <ul>
          <li><strong>Partidos jugados:</strong> ${jugador.partidos}</li>
          <li><strong>Intentos:</strong> ${jugador.intentos || 0}</li>
          <li><strong>Puntos totales:</strong> ${jugador.puntos}</li>
          <li><strong>Promedio de puntos:</strong> ${jugador.prom_puntos}</li>
          <li><strong>Asistencias totales:</strong> ${jugador.asistencias}</li>
          <li><strong>Promedio de asistencias:</strong> ${jugador.prom_asistencias}</li>
          <li><strong>Rebotes totales:</strong> ${jugador.rebotes_totales || 0}</li>
          <li><strong>Promedio de rebotes:</strong> ${jugador.prom_total_rebotes || jugador.prom_rebotes}</li>
          <li><strong>Porcentaje TC:</strong> ${jugador.porcentaje_tc}%</li>
          <li><strong>Porcentaje 2P:</strong> ${jugador.porcentaje_2p}%</li>
          <li><strong>Porcentaje 3P:</strong> ${jugador.porcentaje_3p}%</li>
          <li><strong>Porcentaje TL:</strong> ${jugador.porcentaje_tl}%</li>
          <li><strong>Robos promedio:</strong> ${jugador.prom_robo}</li>
          <li><strong>Tapones promedio:</strong> ${jugador.prom_bloqueos}</li>
          <li><strong>Minutos promedio:</strong> ${jugador.minutos_prom}</li>
        </ul>
      `;
      resultadoDiv.style.color = "black";
    } else {
      resultadoDiv.textContent = "Jugador no encontrado.";
      resultadoDiv.style.color = "red";
    }

    form.reset();
  });
});
