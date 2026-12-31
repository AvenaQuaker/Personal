const MAPS_DATA = [
      // Fila 1 (2 slots centrados arriba)
      {
        id: 'eternity',
        name: 'Campo de batalla de la Eternidad',
        image: 'CB.png'
      },
      {
        id: 'dragon',
        name: 'Comarca del dragón',
        image: 'CD.png'
      },
      {
        id: 'volskaya',
        name: 'Fundición de Volskaya',
        image: 'FV.png'
      },
      {
        id: 'cursed',
        name: 'Hondomada maldita',
        image: 'CM.png'
      },
      {
        id: 'garden',
        name: 'Jardín del terror',
        image: 'JT.png'
      },
      {
        id: 'alterac',
        name: 'Paso de Alterac',
        image: 'PA.png'
      },
      {
        id: 'braxis',
        name: 'Resistencia en Braxis',
        image: 'RB.png'
      },
      {
        id: 'shrines',
        name: 'Sagrarios Infernales',
        image: 'SI.png'
      },
      {
        id: 'sky-temple',
        name: 'Templo celeste',
        image: 'TC.png'
      },
      {
        id: 'towers',
        name: 'Torres de la perdición',
        image: 'TP.png'
      },
      {
        id: 'tomb',
        name: 'Tumba de la reina araña',
        image: 'TB.png'
      }
    ];

    // Fondos sci-fi / fantasía aleatorios de prueba
    const RANDOM_BACKGROUNDS = [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1920&q=85',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=85',
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=85',
      'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1920&q=85',
      'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=1920&q=85'
    ];

    const mapsGrid = document.getElementById('mapsGrid');
    const slotImageUploader = document.getElementById('slotImageUploader');
    let activeSlotIndex = null;

    /**
     * Renderiza las 11 tarjetas en el grid asimétrico
     */
    function renderMapGrid() {
      mapsGrid.innerHTML = '';

      MAPS_DATA.forEach((map, index) => {
        const slot = document.createElement('article');
        slot.className = 'map-slot';
        slot.innerHTML = `
          <div class="map-frame map-slot">
              <div class="map-inner">
                <img src="${map.image}" alt="${map.name}" class="map-image" />
              </div>
          </div>
        `;

        mapsGrid.appendChild(slot);
      });
    }

    // Inicializar grid
    renderMapGrid();

document.addEventListener("DOMContentLoaded", () => {
  renderMapGrid();

  tippy(".map-frame", {
    trigger: "click",
    interactive: true,
    theme: "hots",
    placement: "top",
    content(reference) {
      const container = document.createElement("div");
      container.className = "hots-actions";
      container.innerHTML = `
        <button class="btn-ban">Ban</button>
        <button class="btn-pick">Pick</button>
      `;

      // Acción BAN
      container.querySelector(".btn-ban").addEventListener("click", () => {
        reference.classList.remove("is-picked");
        reference.classList.toggle("is-banned");
        reference._tippy.hide();
      });

      // Acción PICK
      container.querySelector(".btn-pick").addEventListener("click", () => {
        reference.classList.remove("is-banned");
        reference.classList.toggle("is-picked");
        reference._tippy.hide();
      });

      return container;
    },
  });
});