<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🌷 el rincón de susana ✿</title>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Pixelify+Sans:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --pink: #f9c8d9;
      --pink-dark: #f4a0be;
      --lavender: #e8d5f5;
      --mint: #c8f0e0;
      --caramel: #e8c9a0;
      --caramel-dark: #d4a870;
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
        radial-gradient(circle at 50% 50%, #fdecd5 0%, transparent 60%);
      font-family: 'Nunito', sans-serif;
      color: var(--text);
      min-height: 100vh;
      padding: 20px;
    }

    body::before {
      content: "🍂 ✦ ☕ ✦ 🍂 ✦ ☕ ✦ 🍂 ✦ ☕ ✦ 🍂 ✦ ☕ ✦ 🍂 ✦ ☕ ✦ 🍂 ✦ ☕ ✦";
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
      font-size: 2.4rem;
      color: #d46fa0;
      text-shadow: 3px 3px 0 #f9c8d9, 5px 5px 0 #e8d5f5;
      letter-spacing: 1px;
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
      .site-title { font-size: 1.7rem; }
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

    .intro-text {
      font-size: 0.9rem;
      line-height: 1.8;
    }

    /* ── LISTA DE COSAS ── */
    .list-kawaii { list-style: none; }
    .list-kawaii li {
      padding: 6px 0;
      font-size: 0.88rem;
      border-bottom: 1px dashed var(--border);
      display: flex;
      align-items: flex-start;
      gap: 8px;
      line-height: 1.5;
    }
    .list-kawaii li:last-child { border-bottom: none; }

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

    .profile-quote {
      text-align: center;
      font-size: 0.78rem;
      color: var(--caramel-dark);
      font-style: italic;
      margin-top: 10px;
      border-top: 1.5px dashed var(--border);
      padding-top: 10px;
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
      background: linear-gradient(to right, var(--pink), var(--lavender), var(--caramel), var(--pink));
      border-radius: 30px;
      padding: 6px 0;
      overflow: hidden;
      margin-bottom: 22px;
      border: 2px solid var(--border);
      font-size: 0.82rem;
      font-weight: 700;
      color: #7a3a5a;
    }

    marquee { letter-spacing: 2px; }
  </style>
</head>
<body>
<div class="wrapper">

  <!-- HEADER -->
  <header>
    <div class="deco-row">🌷 ꒰ ˘͈ᵕ˘͈ ꒱ 🌷</div>
    <h1 class="site-title">🌷 ¡hola! soy susana</h1>
    <p class="site-subtitle">bienvenido/a a mi pequeño rincón de internet ☕📚</p>
    <div class="deco-row" style="animation-delay:0.3s">🍂 🎀 ☕ 🎀 🍂</div>
  </header>

  <!-- NAV -->
  <nav>
    <a href="#">🏠 inicio</a>
    <a href="#">📖 diario</a>
    <a href="#">🎧 playlist</a>
    <a href="#">🎬 obsesiones</a>
    <a href="#">🔗 links</a>
    <a href="#">📬 guestbook</a>
  </nav>

  <!-- MARQUEE -->
  <div class="marquee-wrap">
    <marquee>
      ✦ la curiosidad siempre gana 🤎 ✦ mentalmente en otoño los 365 días del año 🍂 ✦ sobrevivo gracias al café ☕ ✦ gracias por visitar, vuelve pronto ♡ ✦
    </marquee>
  </div>

  <!-- GRID PRINCIPAL -->
  <div class="grid">

    <!-- COLUMNA PRINCIPAL -->
    <main>

      <!-- INTRO -->
      <div class="card">
        <div class="card-title">💌 sobre mí</div>
        <p class="intro-text">
          tengo 15 años y una cantidad preocupante de hobbies, así que resumirlos todos sería
          imposible. cuando no estoy escribiendo, probablemente esté viendo una película,
          leyendo un libro, haciendo un edit, organizando mi vida en Notion o investigando
          algún tema que descubrí hace cinco minutos. 🤓
        </p>
      </div>

      <!-- COSAS QUE ME DEFINEN -->
      <div class="card">
        <div class="card-title">🎀 cosas que me definen</div>
        <ul class="list-kawaii">
          <li>✍️ escritora en proceso (y futura editora)</li>
          <li>🎬 cinéfila hasta niveles preocupantes</li>
          <li>📖 lectora compulsiva de fantasía, clásicos y cualquier libro que llame mi atención</li>
          <li>♟️ ajedrecista por diversión</li>
          <li>🎨 me encantan el diseño, los collages, los edits y todo lo creativo</li>
          <li>📷 fan de la fotografía, Pinterest y las cosas aesthetic</li>
          <li>☕ sobrevivo gracias al café</li>
          <li>🍂 vivo mentalmente en otoño los 365 días del año</li>
          <li>🌎 me apasionan los idiomas, viajar y conocer culturas diferentes</li>
        </ul>
      </div>

      <!-- ENTRADAS DEL DIARIO -->
      <div class="card">
        <div class="card-title">📝 últimas entradas</div>

        <article class="post">
          <div class="post-date">📅 30 de junio, 2026</div>
          <div class="post-title">🎀 edits hasta las 2am (otra vez)</div>
          <div class="post-body">
            juro que solo iba a ajustar una transición de 0,3 segundos y de repente ya eran
            las 2am 😭 pero quedó bien bonito así que no me arrepiento del todo.
          </div>
          <div class="post-tags">
            <span class="tag">🎨 edits</span>
            <span class="tag">🌙 noche</span>
          </div>
        </article>

        <article class="post">
          <div class="post-date">📅 27 de junio, 2026</div>
          <div class="post-title">☕ encontré una cafetería nueva</div>
          <div class="post-body">
            estaba investigando cafeterías aesthetic en Pinterest (como siempre) y encontré
            una que tenía toda la vibra otoñal que me encanta, aunque sea junio. me llevé mi
            cuaderno y escribí dos páginas de mi historia sin darme cuenta.
          </div>
          <div class="post-tags">
            <span class="tag">☕ cafés</span>
            <span class="tag">✍️ escritura</span>
          </div>
        </article>

        <article class="post">
          <div class="post-date">📅 24 de junio, 2026</div>
          <div class="post-title">🧟 maratón de Resident Evil</div>
          <div class="post-body">
            volví a caer en el hoyo de Resident Evil otra vez. terminé analizando la película
            como si me pagaran por ello y anotando teorías en uno de mis mil cuadernos. 📝
          </div>
          <div class="post-tags">
            <span class="tag">🎬 cine</span>
            <span class="tag">🧟 obsesiones</span>
          </div>
        </article>
      </div>

    </main>

    <!-- SIDEBAR -->
    <aside>

      <!-- PERFIL -->
      <div class="card">
        <div class="card-title">👤 perfil</div>
        <div class="profile-pic">🌷</div>
        <div class="profile-name">susana</div>
        <div class="profile-bio">
          15 años · escritora en proceso<br>
          lectora, cinéfila y adicta al café ☕
        </div>
        <div class="profile-quote">"la curiosidad siempre gana" 🤎</div>
      </div>

      <!-- AHORA ESCUCHANDO -->
      <div class="card">
        <div class="card-title">🎧 mi playlist</div>
        <div class="now-playing" style="margin-bottom:10px;">
          <div class="np-icon">💿</div>
          <div class="np-info">
            <div class="np-song">Lana Del Rey</div>
            <div class="np-artist">🍂 modo otoño activado</div>
          </div>
        </div>
        <ul class="list-kawaii">
          <li>🩵 Taylor Swift</li>
          <li>🤖 soundtrack de FNAF</li>
          <li>🎬 bandas sonoras de películas</li>
          <li>✨ (y unas cuantas playlists más...)</li>
        </ul>
      </div>

      <!-- OBSESIONES ACTUALES -->
      <div class="card">
        <div class="card-title">🎥 obsesiones actuales</div>
        <ul class="list-kawaii">
          <li>🧟 Resident Evil</li>
          <li>📚 escribir historias</li>
          <li>🎞️ analizar películas a fondo</li>
          <li>☕ buscar cafeterías bonitas</li>
          <li>🎀 hacer edits hasta tarde</li>
        </ul>
      </div>

      <!-- DATO CURIOSO -->
      <div class="card">
        <div class="card-title">📌 dato curioso</div>
        <p class="intro-text" style="font-size:0.85rem;">
          tengo más cuadernos, notas y listas de las que cualquier persona necesita.
          si se me ocurre una idea, probablemente ya esté escrita en algún sitio. 📝
        </p>
      </div>

    </aside>
  </div>

  <!-- FOOTER -->
  <footer>
    <p>✦ hecho con ♡ y mucho café ✦ hosteado en <a href="https://neocities.org" target="_blank">neocities</a> ✦</p>
    <p style="margin-top:6px">© 2026 susana 🌷 — última actualización: junio 2026</p>
  </footer>

</div>
</body>
</html>
