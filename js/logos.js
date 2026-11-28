/* ============================================================
   logos.js
   Objeto con todos los SVGs inline usados en el proyecto.
   Uso: document.getElementById('icon-python').innerHTML = LOGOS.python;

   Si querés agregar un logo nuevo:
   1. Conseguís el SVG (devicon, simpleicons, etc.)
   2. Lo pegás acá como string
   3. Lo usás en el HTML con la función insertLogos()
   ============================================================ */

const LOGOS = {

  python: `<svg viewBox="0 0 128 128"><linearGradient id="py1" x1="70.252" y1="1237.476" x2="170.659" y2="1098.827" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5A9FD4"/><stop offset="1" stop-color="#306998"/></linearGradient><linearGradient id="py2" x1="209.474" y1="1098.011" x2="173.62" y2="1149.537" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD43B"/><stop offset="1" stop-color="#FFE873"/></linearGradient><path fill="url(#py1)" d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V69.182c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"/><path fill="url(#py2)" d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.693 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"/></svg>`,

  pandas: `<svg viewBox="0 0 128 128"><path d="M51.483 0h13.265v128H51.483zm12.769 0h13.265v128H64.252zM38.218 57.667h13.265v12.666H38.218zm37.814 0h13.265v12.666H76.032z" fill="#130754"/><path d="M51.483 44.401h13.265v13.265H51.483zm12.769 0h13.265v13.265H64.252zM51.483 70.332h13.265v13.265H51.483zm12.769 0h13.265v13.265H64.252z" fill="#E70488"/></svg>`,

  numpy: `<svg viewBox="0 0 128 128"><path fill="#4DABCF" d="M62.763 0L33.098 16.74v33.481L62.763 33.48V0z"/><path fill="#4D77CF" d="M65.237 0v33.481l29.665 16.74V16.74L65.237 0z"/><path fill="#4DABCF" d="M33.098 52.69v33.481l29.665 16.741V69.431L33.098 52.69z"/><path fill="#4D77CF" d="M94.902 52.69L65.237 69.431v33.481l29.665-16.741V52.69z"/><path fill="#4DABCF" d="M4 68.611v33.481l29.098 16.74V85.351L4 68.611z"/><path fill="#4D77CF" d="M33.098 118.832L62.763 128v-33.149L33.098 78.111v40.721z"/><path fill="#4DABCF" d="M65.237 94.851V128l29.665-9.168V78.111L65.237 94.851z"/><path fill="#4D77CF" d="M94.902 68.611L124 85.351v-16.74L94.902 51.871v16.74z"/></svg>`,

  git: `<svg viewBox="0 0 128 128"><path fill="#F34F29" d="M124.742 58.378L69.625 3.264c-3.172-3.174-8.32-3.174-11.497 0L46.685 14.71l14.518 14.518c3.375-1.139 7.243-.375 9.932 2.314 2.703 2.706 3.461 6.607 2.294 9.993l13.992 13.993c3.385-1.167 7.292-.413 9.994 2.295 3.78 3.777 3.78 9.9 0 13.679a9.667 9.667 0 01-13.683 0 9.677 9.677 0 01-2.105-10.521L67.769 47.741v34.998a9.634 9.634 0 012.559 1.808c3.778 3.777 3.778 9.9 0 13.679-3.779 3.778-9.896 3.778-13.674 0-3.779-3.779-3.779-9.902 0-13.679a9.634 9.634 0 013.29-2.105V47.333a9.633 9.633 0 01-3.29-2.105c-2.731-2.73-3.465-6.683-2.211-10.098L39.981 20.652 3.256 57.408a8.123 8.123 0 000 11.499l55.112 55.117c3.174 3.174 8.32 3.174 11.499 0l54.875-54.878a8.13 8.13 0 000-11.768"/></svg>`,

  github: `<svg viewBox="0 0 128 128"><path fill="#181616" d="M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.709-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z"/></svg>`,

  javascript: `<svg viewBox="0 0 128 128"><path fill="#F0DB4F" d="M2 2h125v125H2z"/><path fill="#323330" d="M116 96.7c-1.6-10-9.5-13.3-20-14.5l-.6-.1c-6.8-.8-11.1-2.9-11.9-5.9-.7-2.6.9-5.3 4.9-7.1 5.4-2.4 11.9-1 15.1 3.3l11-7.1c-5.6-7.6-14.4-10.8-23.4-9.1-11.9 2.2-20 10.5-18.1 22.1 1.6 10.1 9.5 13.9 20.5 15.2l.6.1c7.2 1 10.5 3.6 11 6.8.7 4.3-3.6 7.3-10.5 7.3-7.3 0-12.5-3.9-14.9-9.3L69 105c5.3 10.9 15 15.5 26.6 14.1 13.2-1.5 22-9.5 20.4-22.4zm-56.9-55.2h-13.4v35.1c0 12.6-5.4 15.1-13.1 15.1-4.1 0-8.2-1.6-11-5.5l-11 7.1c4.3 7.4 11.3 11.3 22.1 11.3 13.6 0 26.4-7.3 26.4-27.9V41.5z"/></svg>`,

  html5: `<svg viewBox="0 0 128 128"><path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z"/><path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z"/><path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"/><path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.336-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"/></svg>`,

  css3: `<svg viewBox="0 0 128 128"><path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z"/><path fill="#33A9DC" d="M64.001 117.025l36.559-10.137 8.601-96.354H64.001v106.491z"/><path fill="#fff" d="M64.001 51.429H45.117L43.737 36.58H64.001V22.062H28.062l.418 4.675 4.281 47.979H64.001V51.429z"/><path fill="#fff" d="M64.001 92.49l-.061.018-15.624-4.228-.999-11.12H32.986l1.965 21.962 28.964 8.045.086-.024V92.49z"/><path fill="#EBEBEB" d="M63.952 51.429v13.637h17.377l-1.635 17.886-15.742 4.231v14.141l28.984-8.030.213-2.388 3.300-36.924.337-3.553H63.952zm0-29.367v14.518h33.944l.283-3.169.636-7.138.335-4.211H63.952z"/></svg>`,

  vscode: `<svg viewBox="0 0 128 128"><path fill="#0065A9" d="M90.767 11.26L50.244 51.088 28.158 34.21 10 45.047v37.906l18.158 10.837 22.086-16.878 40.523 39.828L118 102.962V25.038L90.767 11.26zm20.666 80.33l-28.806-27.59 28.806-27.59v55.18z"/></svg>`,

  figma: `<svg viewBox="0 0 128 128"><path fill="#F24E1E" d="M64 40H40v24h24V40z"/><path fill="#FF7262" d="M88 40H64v24l24-24z"/><path fill="#1ABCFE" d="M64 64H40v24a24 24 0 0024-24z"/><path fill="#0ACF83" d="M64 16H40a24 24 0 0024 24V16z"/><path fill="#A259FF" d="M88 28a24 24 0 00-24-12v24a24 24 0 0024-12z"/></svg>`,

  /* Logos con texto (sin SVG de devicon disponible) */
  postgresql: `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#336791"/><text x="64" y="78" text-anchor="middle" font-size="28" font-weight="800" fill="white" font-family="sans-serif">PG</text></svg>`,
  mysql:      `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#00618A"/><text x="64" y="78" text-anchor="middle" font-size="22" font-weight="800" fill="white" font-family="sans-serif">MySQL</text></svg>`,
  sqlite:     `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#0F80CC"/><text x="64" y="78" text-anchor="middle" font-size="22" font-weight="800" fill="white" font-family="sans-serif">SQLite</text></svg>`,
  aws:        `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#232F3E"/><text x="64" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="#FF9900" font-family="sans-serif">aws</text><text x="64" y="84" text-anchor="middle" font-size="10" font-weight="600" fill="#aaa" font-family="sans-serif">Amazon Web Services</text></svg>`,
  gcloud:     `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#4285F4"/><text x="64" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="white" font-family="sans-serif">Google</text><text x="64" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="white" font-family="sans-serif">Cloud</text></svg>`,
  notion:     `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#fff" stroke="#e5e5e5" stroke-width="2"/><text x="64" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#333" font-family="sans-serif">Notion</text><text x="64" y="84" text-anchor="middle" font-size="28" font-family="sans-serif">📝</text></svg>`,
  trello:     `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#0052CC"/><text x="64" y="78" text-anchor="middle" font-size="18" font-weight="800" fill="white" font-family="sans-serif">Trello</text></svg>`,
  excel:      `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#217346"/><text x="64" y="78" text-anchor="middle" font-size="20" font-weight="800" fill="white" font-family="sans-serif">Excel</text></svg>`,
  camunda:    `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#FF7900"/><text x="64" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="white" font-family="sans-serif">BPM</text><text x="64" y="82" text-anchor="middle" font-size="10" font-weight="600" fill="rgba(255,255,255,.8)" font-family="sans-serif">Camunda</text></svg>`,
  staruml:    `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#1a73e8"/><text x="64" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="white" font-family="sans-serif">UML</text><text x="64" y="82" text-anchor="middle" font-size="10" font-weight="600" fill="rgba(255,255,255,.8)" font-family="sans-serif">StarUML</text></svg>`,
  linux:      `<svg viewBox="0 0 128 128"><path fill="#eee" d="M64 7.7C33.1 7.7 8.1 32.7 8.1 63.6s25 55.9 55.9 55.9 55.9-25 55.9-55.9S94.9 7.7 64 7.7z"/><path fill="#DD3B20" d="M64 15c-26.9 0-48.6 21.8-48.6 48.6S37.1 112.2 64 112.2s48.6-21.8 48.6-48.6S90.9 15 64 15z"/><path fill="#fff" d="M64 25c-21.3 0-38.6 17.3-38.6 38.6S42.7 102.2 64 102.2s38.6-17.3 38.6-38.6S85.3 25 64 25zm0 10c5 0 9.7 1.3 13.8 3.5L38.5 77.8C36.3 73.7 35 69 35 64c0-16.1 13-29 29-29zm0 58c-5 0-9.7-1.3-13.8-3.5l39.3-39.3c2.2 4.1 3.5 8.8 3.5 13.8 0 16.1-13 29-29 29z"/></svg>`,
  jupyter:    `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#F37726"/><circle cx="64" cy="64" r="38" fill="white"/><circle cx="64" cy="64" r="26" fill="#F37726"/><circle cx="47" cy="43" r="7" fill="#979797"/><circle cx="81" cy="43" r="7" fill="#F37726"/><circle cx="64" cy="93" r="7" fill="#979797"/></svg>`,
  bash:       `<svg viewBox="0 0 128 128"><path fill="#293138" d="M2 2h125v125H2z"/><path fill="#4EAA25" d="M74.459 61.009L23 99V29z"/><path fill="#fff" d="M74.459 61.009L105 99V29z" opacity=".5"/></svg>`,

};

/* ── Función auxiliar para insertar logos por data-logo ──
   Uso en HTML: <span data-logo="python"></span>
   El script reemplaza el contenido con el SVG correspondiente.
*/
function insertLogos() {
  document.querySelectorAll('[data-logo]').forEach(el => {
    const key = el.dataset.logo;
    if (LOGOS[key]) el.innerHTML = LOGOS[key];
  });
}

insertLogos();
