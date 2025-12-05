class Footer extends HTMLElement {
    constructor() {
        super();
        this.menu = null;
        this.menuFavoritos = null;
        this.overlay = null;
        this.usuarioActivo = null;
    }
    connectedCallback() {
        this.innerHTML = this.template;
    }
    get template() {
        let contenidoHTML = `
      <div class="contenedorFooter">

        <div class="footerSup">
          <div class="fSupIzq">
            <a href="aboutLegal.html">Términos Legales</a>
            <a href="#">Visita nuestro blog</a>
            <a href="#">Contacto</a>
          </div>

          <div class="fSupDer">
            <p>Únete a nuestra comunidad</p>
            <div class="iconos">

              <!-- Discord (SVG válido, limpio) -->
              <a href="https://discord.com" aria-label="Discord">
                <svg class="iconoDiscord" viewBox="0 0 24 24">
                  <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.249a18.27 18.27 0 0 0-5.47 0c-.164-.393-.405-.874-.617-1.249a.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.028C2.14 9.046 1.516 13.58 1.808 18.061a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.027c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.19.372-.287a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.194.372.287a.077.077 0 0 1-.006.128 12.299 12.299 0 0 1-1.873.892.076.076 0 0 0-.04.106c.36.699.773 1.364 1.225 1.994a.077.077 0 0 0 .084.028 19.876 19.876 0 0 0 6.002-3.03.077.077 0 0 0 .03-.056c.5-7.138-.838-11.64-3.548-13.664a.061.061 0 0 0-.031-.03ZM8.52 15.348c-1.183 0-2.157-1.084-2.157-2.419 0-1.334.955-2.419 2.157-2.419 1.21 0 2.175 1.094 2.157 2.419 0 1.335-.955 2.419-2.157 2.419Zm6.98 0c-1.183 0-2.157-1.084-2.157-2.419 0-1.334.955-2.419 2.157-2.419 1.21 0 2.175 1.094 2.157 2.419 0 1.335-.947 2.419-2.157 2.419Z"/>
                </svg>
              </a>

              <!-- X -->
              <a href="https://x.com" aria-label="X">
                <svg class="iconoX" viewBox="0 0 24 24">
                  <path d="M18.244 2H21.75l-7.59 8.682L22 22h-5.656l-4.415-5.816L7.03 22H2.5l8.09-9.254L2 2h5.75l4.02 5.327L18.244 2zM17.2 20.2h1.52L7.22 3.71H5.57L17.2 20.2z"/>
                </svg>
              </a>

              <!-- Instagram -->
              <a href="https://instagram.com" aria-label="Instagram">
                <svg class="iconoInstagram" viewBox="0 0 24 24">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm4.25 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm5-1.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                </svg>
              </a>

              <!-- Facebook -->
              <a href="https://facebook.com" aria-label="Facebook">
                <svg class="iconoFacebook" viewBox="0 0 24 24">
                  <path d="M13.5 22v-9h3l.5-4h-3.5V6.5c0-1.04.29-1.75 1.79-1.75H17V1.14C16.41 1.07 15.19 1 13.8 1 10.9 1 9 2.66 9 5.76V9H6v4h3v9h4.5z"/>
                </svg>
              </a>

              <!-- YouTube -->
              <a href="https://youtube.com" aria-label="YouTube">
                <svg class="iconoYoutube" viewBox="0 0 24 24">
                  <path d="M21.8 8s-.2-1.5-.8-2.2c-.8-.9-1.7-.9-2.1-1-3.3-.3-6.9-.3-6.9-.3s-3.6 0-6.9.3c-.5.1-1.3.1-2.1 1C2.4 6.5 2.2 8 2.2 8S2 9.8 2 11.5v1c0 1.8.2 3.5.2 3.5s.2 1.5.8 2.2c.8.9 1.7.9 2.1 1 3.3.3 6.9.3 6.9.3s3.6 0 6.9-.3c.5-.1 1.3-.1 2.1-1 .6-.7.8-2.2.8-2.2s.2-1.8.2-3.5v-1c0-1.7-.2-3.5-.2-3.5zM9.75 14.78V8.72l5.5 3.03-5.5 3.03z"/>
                </svg>
              </a>

              <!-- Twitch -->
              <a href="https://twitch.tv" aria-label="Twitch">
                <svg class="iconoTwitch" viewBox="0 0 24 24">
                  <path d="M4.265 2 2 5.118v14.824h5.647V22h2.823l2.824-2.058h4.235L22 14.647V2H4.265zm15.529 11.471-2.118 2.118h-4.941l-2.823 2.058v-2.058H5.647V3.882h14.147v9.589zM15.882 7.53h1.412v4.235h-1.412V7.53zm-4.235 0h1.411v4.235h-1.411V7.53z"/>
                </svg>
              </a>

            </div>
          </div>
        </div>

        <div class="footerInf">
          <p>© [2025] [Gaming Knowledge]. Proyecto académico sin fines comerciales. 
          Las imágenes, logotipos y vídeos pertenecen a sus respectivos propietarios 
          y se utilizan únicamente con fines informativos y educativos.</p>
        </div>

      </div>
    `;
        return contenidoHTML;
    }

}

let etiquetaFooter = window.customElements.define("footer-custom", Footer);
export { etiquetaFooter }; 