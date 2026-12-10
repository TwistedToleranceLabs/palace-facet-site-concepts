/* Palace & Facet — concept studies.
   Five fictional brands. Each concept is the supplied design image, shown exactly as delivered (3:2, uncropped). */
(function () {
  const st = document.createElement('style');
  st.textContent = '.cm{position:relative;width:100%;aspect-ratio:3/2;overflow:hidden;line-height:0}.cm img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:contain}';
  document.head.appendChild(st);

  const C = [
    { id:'margot', n:'01', name:'Margot House', kind:'Bistro & Bar', color:'#c2402a', ink:'#4a1218', ground:'#f8f3ea',
      blurb:'A website that feels like the warm dining room everyone wants a table at. Candlelit photography, a sharp editorial serif and a booking bar right in the hero.',
      alt:'Margot House bistro website concept: headline “An evening worth writing home about”, a booking bar and a candlelit plate of duck framed in a terracotta arch' },
    { id:'solenne', n:'02', name:'Solenne Atelier', kind:'Aesthetics Studio', color:'#c9778a', ink:'#3b1f2b', ground:'#f1ddd5',
      blurb:'Quiet luxury for a treatment studio. Pearl light, glass and thin serifs, with a booking path that never raises its voice.',
      alt:'Solenne aesthetics studio website concept: headline “Skin, considered.”, a portrait in a glass capsule and a consultations card' },
    { id:'meridian', n:'03', name:'Meridian Roof Audit', kind:'Roofing & Solar', color:'#ff5a1f', ink:'#f2efe6', ground:'#0c131a',
      blurb:'Mission-control confidence for a roofing crew. Hard type, live-looking scan data and a quote path built for thumbs.',
      alt:'Meridian roofing and solar website concept: headline “Know your roof before the storm does”, with a drone scanning a roof and solar panels' },
    { id:'cedar', n:'04', name:'Cedar Grove Dentistry', kind:'Family Practice', color:'#a6ea2a', ink:'#f5f1e3', ground:'#0d3a27',
      blurb:'A dentist you would actually look forward to. Deep green, a friendly serif, bright lime and booking in two taps.',
      alt:'Cedar Grove family dentistry website concept: headline “Confidence lives here.”, a laughing patient, a tooth mascot and appointment times' },
    { id:'northline', n:'05', name:'Northline Inspection', kind:'Home Inspection', color:'#2450d8', ink:'#0f1b33', ground:'#f5f4ee',
      blurb:'Blueprint clarity for a home inspector. Drafting-paper grid, mono detail and a sample report clipped right into the hero.',
      alt:'Northline home inspection website concept: headline “See the house before you buy it.”, with a cutaway house drawing and a sample report' }
  ];

  window.PF = {
    concepts: C,
    mock(id) { const c = C.find(x => x.id === id); return `<div class="cm cm-${c.id}"><img src="../shared/img/${c.id}.webp" alt="${c.alt}" width="2496" height="1664" decoding="async"></div>`; },
    mountAll(root) { (root || document).querySelectorAll('[data-mock]').forEach(el => { el.innerHTML = PF.mock(el.dataset.mock); }); }
  };
})();
