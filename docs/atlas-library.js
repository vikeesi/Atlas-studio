
(() => {
  const key = "atlas-landmass-library-v1";

  function read() {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  }

  function write(items) {
    localStorage.setItem(key, JSON.stringify(items));
  }

  function save(name, polygons) {
    const items = read();
    items.push({
      id: Date.now().toString(36) +
        Math.random().toString(36).slice(2),
      name,
      polygons
    });
    write(items);
  }

  function all() {
    const items = read();

    // Include previously saved Auralis regions.
    try {
      const raw =
        localStorage.getItem("atlas-auralis-v2") ||
        localStorage.getItem("atlas-auralis-v1");

      const project = JSON.parse(raw || "{}");

      for (const r of project.regions || []) {
        if (!r.bridge && r.points?.length >= 3) {
          items.push({
            id: "auralis-" + r.id,
            name: r.name || "Unnamed realm",
            polygons: [r.points],
            source: "Auralis"
          });
        }
      }
    } catch {}

    return items;
  }

  function open(place) {
    const existing =
      document.getElementById("atlasLibrary");

    if (existing) {
      existing.remove();
      return;
    }

    const panel = document.createElement("section");
    panel.id = "atlasLibrary";
    panel.style.cssText = `
      position:fixed;
      left:12px;
      bottom:86px;
      width:min(340px,42vw);
      max-height:calc(100dvh - 120px);
      overflow:auto;
      background:#253441;
      color:#edf2f6;
      border-radius:12px;
      padding:14px;
      box-shadow:0 8px 30px #0006;
      z-index:100000;
      font:14px system-ui,sans-serif;
    `;

    const heading = document.createElement("h2");
    heading.textContent = "Landmass Library";
    panel.append(heading);

    const close = document.createElement("button");
    close.textContent = "Close";
    close.onclick = () => panel.remove();
    panel.append(close);

    const search = document.createElement("input");
    search.placeholder = "Search saved islands";
    search.style.cssText =
      "width:100%;padding:10px;margin:10px 0;";

    panel.append(search);

    const grid = document.createElement("div");
    grid.style.cssText =
      "display:grid;grid-template-columns:" +
      "repeat(2,minmax(0,1fr));gap:10px;";

    panel.append(grid);

    function render() {
      grid.replaceChildren();

      const items = all().filter(item =>
        item.name.toLowerCase().includes(
          search.value.toLowerCase()
        )
      );

      for (const item of items) {
        const card = document.createElement("div");
        card.style.cssText =
          "background:#354655;padding:8px;" +
          "border-radius:8px;min-width:0;";

        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns,"svg");
        svg.setAttribute("viewBox","0 0 140 95");
        svg.style.cssText =
          "width:100%;background:#7899b4;" +
          "border-radius:6px;touch-action:none;" +
          "cursor:grab;";

        const points = item.polygons.flat();

        if (!points.length) continue;

        const xs = points.map(p => p[0]);
        const ys = points.map(p => p[1]);

        const l = Math.min(...xs);
        const r = Math.max(...xs);
        const t = Math.min(...ys);
        const b = Math.max(...ys);

        const scale = Math.min(
          120 / Math.max(1,r-l),
          75 / Math.max(1,b-t)
        );

        for (const poly of item.polygons) {
          const shape =
            document.createElementNS(ns,"polygon");

          shape.setAttribute("points",
            poly.map(([x,y]) =>
              `${70+(x-(l+r)/2)*scale},`+
              `${47.5+(y-(t+b)/2)*scale}`
            ).join(" ")
          );

          shape.setAttribute("fill","#bac8ad");
          shape.setAttribute("stroke","#e1e8d5");
          svg.append(shape);
        }

        let placing = false;

        function beginPlacement() {
          if (placing) return;
          placing = true;

          try {
            sessionStorage.setItem(
              "atlas-transfer",
              JSON.stringify(item.polygons)
            );
            panel.remove();
            place();
          } catch {
            placing = false;
            alert("Could not prepare this island.");
          }
        }

        // ATLAS_DIRECT_DROP
        let ghost = null;
        let startX = 0;
        let startY = 0;
        let dragging = false;

        function removeGhost() {
          ghost?.remove();
          ghost = null;
          dragging = false;
        }

        svg.addEventListener("pointerdown", e => {
          e.preventDefault();
          e.stopPropagation();
          startX = e.clientX;
          startY = e.clientY;
          dragging = false;
          svg.setPointerCapture(e.pointerId);
        });

        svg.addEventListener("pointermove", e => {
          if (!svg.hasPointerCapture(e.pointerId)) return;
          e.preventDefault();
          e.stopPropagation();

          if (!dragging &&
              Math.hypot(e.clientX-startX,e.clientY-startY)>8) {
            dragging = true;
            ghost = svg.cloneNode(true);

            ghost.style.cssText = `
              position:fixed;
              width:160px;
              height:110px;
              background:transparent;
              pointer-events:none;
              opacity:.85;
              z-index:2147483647;
              transform:translate(-50%,-50%);
              filter:drop-shadow(0 3px 5px #0008);
            `;

            const background = ghost.querySelector("rect");
            background?.remove();
            document.body.append(ghost);
          }

          if (ghost) {
            ghost.style.left = e.clientX+"px";
            ghost.style.top = e.clientY+"px";
          }
        });

        svg.addEventListener("pointerup", e => {
          e.stopPropagation();

          const wasDragging = dragging;
          removeGhost();

          sessionStorage.removeItem("atlas-drop-point");

          if (wasDragging) {
            const target = document.elementFromPoint(
              e.clientX,e.clientY
            );

            if (target && panel.contains(target)) return;

            sessionStorage.setItem(
              "atlas-drop-point",
              JSON.stringify({
                x:e.clientX,
                y:e.clientY
              })
            );
          }

          beginPlacement();
        });

        svg.addEventListener("pointercancel",removeGhost);
        svg.addEventListener("lostpointercapture",removeGhost);

        card.append(svg);

        const name = document.createElement("div");
        name.textContent = item.name;
        name.style.cssText =
          "margin:8px 0;overflow-wrap:anywhere;";
        card.append(name);

        const button = document.createElement("button");
        button.textContent = "Place";
        button.onclick = beginPlacement;
        button.style.cssText =
          "width:100%;min-height:44px;";
        card.append(button);

        if (!item.source) {
          const rename =
            document.createElement("button");

          rename.textContent = "Rename";
          rename.onclick = () => {
            const next = prompt("Landmass name",item.name);
            if (!next?.trim()) return;

            const saved = read();
            const entry = saved.find(x => x.id === item.id);

            if (entry) {
              entry.name = next.trim();
              write(saved);
              render();
            }
          };

          card.append(rename);

          const remove =
            document.createElement("button");

          remove.textContent = "Delete";
          remove.onclick = () => {
            if (!confirm("Delete this library asset?")) return;
            write(read().filter(x => x.id !== item.id));
            render();
          };

          card.append(remove);
        }

        grid.append(card);
      }

      if (!items.length) {
        grid.textContent = "No saved landmasses yet.";
      }
    }

    search.oninput = render;
    document.body.append(panel);
    render();
  }

  window.AtlasLibrary = {save,open,all};
})();
