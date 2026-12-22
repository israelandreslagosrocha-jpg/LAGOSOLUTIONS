(() => {
  const inicio = Date.parse('2026-12-21T00:00:00-03:00');
  const cierre = Date.parse('2027-01-20T00:00:00-03:00');
  const vigente = () => Date.now() >= inicio && Date.now() < cierre;
  if (!vigente()) return;
  const planes = {
    growth: ['GROWTH', 700000, 400000, 'LAGO400', 'Guarda las consultas de tu web y revísalas en un panel privado.'],
    pro: ['PRO', 1000000, 700000, 'LAGO700', 'Organiza el seguimiento comercial y edita los contenidos acordados.'],
    medida: ['A MEDIDA', 1500000, 1000000, 'LAGO1000', 'Define los módulos, usuarios e integraciones de tu aplicación.']
  };
  const pesos = n => '$' + n.toLocaleString('es-CL');
  const datos = {};
  for (const [key,[nombre,antes,ahora,codigo,descripcion]] of Object.entries(planes)) {
    const desde = key === 'medida' ? 'Desde ' : '';
    const descuento = ((antes-ahora)*100/antes).toLocaleString('es-CL',{maximumFractionDigits:2});
    const precio = desde + pesos(ahora) + ' CLP';
    const resumen = nombre + ' · ' + precio + ' · ' + codigo;
    const regalo = `
      <div class="regalo">
        <div class="regalo-titulo"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 8h20v5H2zM4 13v9h16v-9M12 8v14M12 8C1 8 5-4 12 8C19-4 23 8 12 8Z"/></svg>Regalo de fin de año</div>
        <div class="regalo-rebaja"><b>−${descuento}%</b><span>DE DESCUENTO${desde ? '<br>EN LA BASE' : ''}</span></div>
        <div class="regalo-antes">ANTES <del>${desde}${pesos(antes)}</del></div>
        <div class="regalo-ahora">AHORA ${desde.toUpperCase()}</div>
        <div class="regalo-precio">${pesos(ahora)} <small>CLP</small></div>
        <div class="regalo-ahorro">Ahorras ${pesos(antes-ahora)}${desde ? ' en la base' : ''}</div>
      </div>`;
    const mensaje = 'Hola Israel, quiero solicitar la auditoría express gratuita y cotizar el plan ' + resumen + '. Mi sitio o idea es ';
    const wa = 'https://wa.me/56961996576?text=' + encodeURIComponent(mensaje);
    const email = 'mailto:info@lagosolutions.cl?subject=' + encodeURIComponent('Auditoría y plan ' + nombre + ' · ' + codigo) + '&body=' + encodeURIComponent(mensaje);
    const enlace = 'https://www.lagosolutions.cl/#oferta-' + key;
    const compartir = 'https://wa.me/?text=' + encodeURIComponent('Regalo de fin de año de LagoSolutions · ' + nombre + ' · Antes ' + desde + pesos(antes) + ', ahora ' + precio + ' (' + descuento + '% de descuento' + (desde ? ' sobre la base' : '') + '). Código ' + codigo + '. Solicita una auditoría gratuita hasta el 19 de enero de 2027. ' + enlace);
    datos[key] = {precio,codigo,resumen,wa,email};
    const tarjeta = document.getElementById('plan-' + key);
    if (tarjeta) {
      tarjeta.querySelector('.plan-price-box').remove();
      const nota = tarjeta.querySelector('.plan-payment-note');
      nota.insertAdjacentHTML('beforebegin', regalo);
      tarjeta.querySelector('.plan-card-header').append(nota);
      nota.innerHTML = `<b>Código ${codigo} · Hasta el 19/01/2027</b><br>Abono inicial de $200.000 incluido. Saldo ${desde.toLowerCase()}${pesos(ahora-200000)} por avance.`;
      const tab = document.querySelector(`[data-slide="${key}"]`);
      if (tab) tab.insertAdjacentHTML('beforeend', ` <span class="rebaja-tab">−${descuento}%</span>`);
      const contacto = tarjeta.querySelector('.plan-card-footer a');
      contacto.href = wa;
      contacto.textContent = 'SOLICITAR AUDITORÍA Y PLAN ↗';
      const opcion = document.createElement('a');
      opcion.href = email;
      opcion.className = 'btn-plan-cta btn-plan-download-alt';
      opcion.textContent = 'Solicitar por correo';
      tarjeta.querySelector('.plan-card-footer').append(opcion);
    }
    document.querySelectorAll('#compare-plan-a option, #compare-plan-b option').forEach(o => {
      if (o.value === key) o.textContent = nombre + ' · ' + precio;
    });
    const modal = document.getElementById('modal-plan');
    if (modal) {
      const item = [...modal.options].find(o => o.value.startsWith(key === 'medida' ? 'PROYECTO A MEDIDA' : 'PLAN ' + nombre + ' ('));
      if (item) item.value = item.textContent = 'Auditoría express gratuita + ' + resumen;
    }
    const lista = document.getElementById('ofertas-lista');
    if (lista) lista.insertAdjacentHTML('beforeend', `
      <article id="oferta-${key}" class="oferta" data-oferta="${key}">
        <header><h3>${nombre}</h3></header>
        <p>${descripcion}</p>${regalo}
        <div class="codigo">Código <b>${codigo}</b></div>
        <a class="oferta-cta" href="${wa}" target="_blank" rel="noopener">Pedir auditoría y plan ↗</a>
        <div class="oferta-links"><a href="${email}">Correo</a><a href="#plan-${key}">Alcance</a><a href="${compartir}" target="_blank" rel="noopener" data-share>Compartir</a></div>
      </article>`);
  }
  window.ofertasLago = datos;
  document.querySelectorAll('[data-campana]').forEach(n => n.hidden = false);
  document.querySelectorAll('[data-regular]').forEach(n => n.hidden = true);
  const ir = () => {
    const destino = document.getElementById(location.hash.slice(1));
    if (destino?.classList.contains('oferta')) destino.scrollIntoView({block:'center'});
  };
  ir();
  const revisar = () => { if (!vigente()) location.reload(); };
  window.addEventListener('pageshow', revisar);
  document.addEventListener('visibilitychange', revisar);
  setInterval(revisar, 30000);
})();
