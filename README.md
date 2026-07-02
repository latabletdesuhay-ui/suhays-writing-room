<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>✿ mi diario kawaii ✿</title>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Pixelify+Sans:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --pink: #f9c8d9;
      --pink-dark: #f4a0be;
      --lavender: #e8d5f5;
      --mint: #c8f0e0;
      --yellow: #fdf0b0;
      --peach: #fde0c8;
      --text: #5a3a5a;
      --text-soft: #9a7a9a;
      --white: #fffafd;
      --border: #f0b8d0;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      background-color: #fdf5ff;
      background-image:
        radial-gradient(circle at 20% 20%, #fce4f0 0%, transparent 40%),
        radial-gradient(circle at 80% 80%, #e8d5f5 0%, transparent 40%),
        radial-gradient(circle at 50% 50%, #d5eef5 0%, transparent 60%);
      font-family: 'Nunito', sans-serif;
      color: var(--text);
      min-height: 100vh;
      padding: 20px;
    }

    /* Estrellas de fondo animadas */
    body::before {
      content: "✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦";
      position: fixed;
      top: 10px;
      left: 0;
      width: 100%;
      text-align: center;
      font-size: 10px;
      color: var(--pink-dark);
      opacity: 0.4;
      letter-spacing: 8px;
      animation: twinkle 3s ease-in-out infinite alternate;
      pointer-events: none;
      z-index: 0;
    }

    @keyframes twinkle {
      from { opacity: 0.2; }
      to { opacity: 0.6; }
    }

    .wrapper {
      max-width: 860px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    /* ── HEADER ── */
    header {
      text-align: center;
      padding: 30px 20px 20px;
      animation: fadeDown 0.8s ease both;
    }

    @keyframes fadeDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .site-title {
      font-family: 'Pixelify Sans', monospace;
      font-size: 2.6rem;
      color: #d46fa0;
      text-shadow: 3px 3px 0 #f9c8d9, 5px 5px 0 #e8d5f5;
      letter-spacing: 2px;
    }

    .site-subtitle {
      font-size: 0.95rem;
      color: var(--text-soft);
      margin-top: 6px;
      letter-spacing: 1px;
    }

    .deco-row {
      margin: 10px 0;
      font-size: 1.3rem;
      animation: bounce 2s ease-in-out infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    /* ── NAV ── */
    nav {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      margin: 16px 0 24px;
      animation: fadeDown 0.8s 0.2s ease both;
    }

    nav a {
      background: var(--white);
      border: 2px solid var(--border);
      border-radius: 20px;
      padding: 6px 18px;
      font-size: 0.85rem;
      font-weight: 700;
      color: #d46fa0;
      text-decoration: none;
      transition: all 0.2s;
      box-shadow: 2px 2px 0 var(--pink);
    }

    nav a:hover {
      background: var(--pink);
      transform: translateY(-2px);
      box-shadow: 3px 4px 0 var(--pink-dark);
    }

    /* ── LAYOUT ── */
    .grid {
      display: grid;
      grid-template-columns: 1fr 280px;
      gap: 20px;
      align-items: start;
      animation: fadeUp 0.8s 0.4s ease both;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 680px) {
      .grid { grid-template-columns: 1fr; }
      .site-title { font-size: 1.8rem; }
    }

    /* ── CARD BASE ── */
    .card {
      background: var(--white);
      border: 2px solid var(--border);
      border-radius: 20px;
      padding: 22px 24px;
      box-shadow: 4px 4px 0 var(--pink);
      margin-bottom: 20px;
    }

    .card-title {
      font-family: 'Pixelify Sans', monospace;
      font-size: 1.05rem;
      color: #d46fa0;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .card-title::after {
      content: '';
      flex: 1;
      height: 2px;
      background: linear-gradient(to right, var(--pink), transparent);
      border-radius: 2px;
    }

    /* ── ENTRADA DEL BLOG ── */
    .post {
      border-bottom: 1.5px dashed var(--border);
      padding-bottom: 18px;
      margin-bottom: 18px;
    }
    .post:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }

    .post-date {
      font-size: 0.75rem;
      color: var(--text-soft);
      font-family: 'Pixelify Sans', monospace;
      margin-bottom: 4px;
    }

    .post-title {
      font-size: 1.05rem;
      font-weight: 800;
      color: #c05890;
      margin-bottom: 8px;
    }

    .post-body {
      font-size: 0.9rem;
      line-height: 1.7;
      color: var(--text);
    }

    .post-tags {
      margin-top: 10px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .tag {
      background: var(--lavender);
      border-radius: 12px;
      padding: 2px 12px;
      font-size: 0.75rem;
      color: #8a5aaa;
      font-weight: 700;
    }

    /* ── SIDEBAR ── */
    .profile-pic {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      border: 3px solid var(--pink-dark);
      box-shadow: 3px 3px 0 var(--lavender);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      background: linear-gradient(135deg, var(--pink), var(--lavender));
      margin: 0 auto 12px;
    }

    .profile-name {
      text-align: center;
      font-family: 'Pixelify Sans', monospace;
      font-size: 1.1rem;
      color: #c05890;
    }

    .profile-bio {
      text-align: center;
      font-size: 0.82rem;
      color: var(--text-soft);
      margin-top: 6px;
      line-height: 1.5;
    }

    .stats-row {
      display: flex;
      justify-content: space-around;
      margin-top: 14px;
      border-top: 1.5px dashed var(--border);
      padding-top: 12px;
    }

    .stat { text-align: center; }
    .stat-num {
      font-family: 'Pixelify Sans', monospace;
      font-size: 1.3rem;
      color: #d46fa0;
    }
    .stat-label {
      font-size: 0.7rem;
      color: var(--text-soft);
    }

    /* ── NOW PLAYING ── */
    .now-playing {
      background: linear-gradient(135deg, #fff0f8, var(--lavender));
      border-radius: 14px;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      border: 1.5px solid var(--border);
    }

    .np-icon {
      font-size: 1.6rem;
      animation: spin 4s linear infinite;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .np-info { font-size: 0.8rem; }
    .np-song { font-weight: 800; color: #c05890; }
    .np-artist { color: var(--text-soft); }

    /* ── MOOD ── */
    .mood-bar {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mood-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.82rem;
    }

    .mood-label { width: 70px; color: var(--text-soft); font-size: 0.78rem; }

    .mood-track {
      flex: 1;
      height: 10px;
      background: var(--lavender);
      border-radius: 10px;
      overflow: hidden;
    }

    .mood-fill {
      height: 100%;
      border-radius: 10px;
      transition: width 1s ease;
    }

    /* ── LISTA DE COSAS ── */
    .list-kawaii { list-style: none; }
    .list-kawaii li {
      padding: 5px 0;
      font-size: 0.85rem;
      border-bottom: 1px dashed var(--border);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .list-kawaii li:last-child { border-bottom: none; }

    /* ── FOOTER ── */
    footer {
      text-align: center;
      padding: 24px;
      font-size: 0.8rem;
      color: var(--text-soft);
      font-family: 'Pixelify Sans', monospace;
      animation: fadeUp 0.8s 0.6s ease both;
    }

    footer a {
      color: #d46fa0;
      text-decoration: none;
    }

    /* ── MARQUEE ── */
    .marquee-wrap {
      background: linear-gradient(to right, var(--pink), var(--lavender), var(--mint), var(--pink));
      border-radius: 30px;
      padding: 6px 0;
      overflow: hidden;
      margin-bottom: 22px;
      border: 2px solid var(--border);
      font-size: 0.82rem;
      font-weight: 700;
      color: #c05890;
    }

    marquee { letter-spacing: 2px; }
  </style>
</head>
<body>
<div class="wrapper">

  <!-- HEADER -->
  <header>
    <div class="deco-row">🌸 ꒰ ˘͈ᵕ˘͈ ꒱ 🌸</div>
    <h1 class="site-title">✿ mi pequeño rincón ✿</h1>
    <p class="site-subtitle">un diario lleno de cosas bonitas y momentos especiales ♡</p>
    <div class="deco-row" style="animation-delay:0.3s">🍓 🌷 ⭐ 🌷 🍓</div>
  </header>

  <!-- NAV -->
  <nav>
    <a href="#">🏠 inicio</a>
    <a href="#">📖 diario</a>
    <a href="#">🖼️ galería</a>
    <a href="#">💌 sobre mí</a>
    <a href="#">🔗 links</a>
    <a href="#">📬 guestbook</a>
  </nav>

  <!-- MARQUEE -->
  <div class="marquee-wrap">
    <marquee>
      ✦ bienvenida/o a mi sitio ✦ hecho con amor ✦ sírvete un té 🍵 ✦ todo kawaii todo bonito ✦ gracias por visitar ✦ vuelve pronto ♡ ✦
    </marquee>
  </div>

  <!-- GRID PRINCIPAL -->
  <div class="grid">

    <!-- COLUMNA PRINCIPAL: BLOG -->
    <main>

      <!-- ENTRADA 1 -->
      <div class="card">
        <div class="card-title">📝 últimas entradas</div>

        <article class="post">
          <div class="post-date">📅 30 de junio, 2026</div>
          <div class="post-title">☁️ un día en el mercado de flores</div>
          <div class="post-body">
            hoy fui al mercado y había tantas flores que casi lloro 😭🌷
            compré un ramo de peonías rosas y una plantita de romero para mi ventana.
            el señor del puesto me regaló una margarita extra porque dijo que tenía
            "cara de querer flores" 💐 ¿eso es un halago? lo tomo como halago.
            <br><br>
            luego tomé un té de frutas en esa cafetería nueva con decoración muy cute.
            el vaso tenía forma de fresa 🍓 definitivamente vuelvo.
          </div>
          <div class="post-tags">
            <span class="tag">🌸 cotidiano</span>
            <span class="tag">🌿 naturaleza</span>
            <span class="tag">☕ cafés</span>
          </div>
        </article>

        <article class="post">
          <div class="post-date">📅 27 de junio, 2026</div>
          <div class="post-title">🎨 empecé mi nuevo cuaderno de bocetos</div>
          <div class="post-body">
            por fin abrí el cuaderno que llevaba meses en el cajón (¡demasiado bonito para usarlo!
            ya saben cómo somos 😅). dibujé un gatito con sombrero de hongo y quedó tan gracioso
            que se lo mostré a mi gato real y creo que se ofendió un poco.
          </div>
          <div class="post-tags">
            <span class="tag">🎨 arte</span>
            <span class="tag">🐱 gatos</span>
          </div>
        </article>

        <article class="post">
          <div class="post-date">📅 24 de junio, 2026</div>
          <div class="post-title">🌙 reflexiones de medianoche</div>
          <div class="post-body">
            a veces pienso que la vida es como un cuaderno en blanco y nosotros elegimos
            qué dibujar en cada página. hoy elegí dibujar algo bonito 🌟
            <br><br>
            también comí unas galletas de mantequilla a las 12am y no me arrepiento para nada.
          </div>
          <div class="post-tags">
            <span class="tag">🌙 reflexiones</span>
            <span class="tag">🍪 comida</span>
          </div>
        </article>
      </div>
    </main>

    <!-- SIDEBAR -->
    <aside>

      <!-- PERFIL -->
      <div class="card">
        <div class="card-title">👤 sobre mí</div>
        <div class="profile-pic">🌸</div>
        <div class="profile-name">hana ✿</div>
        <div class="profile-bio">
          amante del té, los gatos y los días nublados.<br>
          coleccionista de cosas bonitas 🌷<br>
          ella / she
        </div>
        <div class="stats-row">
          <div class="stat">
            <div class="stat-num">23</div>
            <div class="stat-label">entradas</div>
          </div>
          <div class="stat">
            <div class="stat-num">🌿</div>
            <div class="stat-label">plantas</div>
          </div>
          <div class="stat">
            <div class="stat-num">1</div>
            <div class="stat-label">gato jefe</div>
          </div>
        </div>
      </div>

      <!-- AHORA ESCUCHANDO -->
      <div class="card">
        <div class="card-title">🎵 ahora escuchando</div>
        <div class="now-playing">
          <div class="np-icon">💿</div>
          <div class="np-info">
            <div class="np-song">Strawberry Fields</div>
            <div class="np-artist">lo-fi café vibes</div>
          </div>
        </div>
      </div>

      <!-- ESTADO DE ÁNIMO -->
      <div class="card">
        <div class="card-title">🌈 estado de ánimo</div>
        <div class="mood-bar">
          <div class="mood-item">
            <span class="mood-label">🌸 feliz</span>
            <div class="mood-track">
              <div class="mood-fill" style="width:85%; background:linear-gradient(to right,#f9c8d9,#f4a0be)"></div>
            </div>
          </div>
          <div class="mood-item">
            <span class="mood-label">☕ calmada</span>
            <div class="mood-track">
              <div class="mood-fill" style="width:90%; background:linear-gradient(to right,#c8f0e0,#9ad8b8)"></div>
            </div>
          </div>
          <div class="mood-item">
            <span class="mood-label">✨ creativa</span>
            <div class="mood-track">
              <div class="mood-fill" style="width:70%; background:linear-gradient(to right,#e8d5f5,#c8a0e8)"></div>
            </div>
          </div>
          <div class="mood-item">
            <span class="mood-label">😴 cansada</span>
            <div class="mood-track">
              <div class="mood-fill" style="width:40%; background:linear-gradient(to right,#fdf0b0,#f0d080)"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ACTUALMENTE -->
      <div class="card">
        <div class="card-title">📌 actualmente</div>
        <ul class="list-kawaii">
          <li>📚 leyendo: <strong>La Ladrona de Libros</strong></li>
          <li>🎮 jugando: <strong>Stardew Valley</strong></li>
          <li>🍵 bebiendo: <strong>té de manzanilla</strong></li>
          <li>🌱 cuidando: <strong>3 nuevas plantas</strong></li>
          <li>🎨 creando: <strong>mi cuaderno de bocetos</strong></li>
        </ul>
      </div>

    </aside>
  </div>

  <!-- FOOTER -->
  <footer>
    <p>✦ hecho con ♡ y mucho té ✦ hosteado en <a href="https://neocities.org" target="_blank">neocities</a> ✦</p>
    <p style="margin-top:6px">© 2026 hana ✿ — última actualización: junio 2026</p>
    <p style="margin-top:10px; font-size:0.7rem; opacity:0.6;">
      🌸 visitas: <span style="color:#d46fa0">1,247</span> 🌸
    </p>
  </footer>

</div>
</body>
</html>
