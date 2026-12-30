const WHATSAPP_NUMBER = '17044881409';
const EMAIL_ADDRESS = 'michelle0053@icloud.com';
const INSTAGRAM_URL = 'https://www.instagram.com/jaramillorealestate/';
const FACEBOOK_URL = 'https://www.facebook.com/share/1Bsh5osNgM/?mibextid=wwXIfr';
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScxL5sl4xb8qLBb5jDBMB5ksCeXrU0t5Q0DM1FVaDHxU8qqsw/viewform?usp=publish-editor';
const GOOGLE_FORM_EMBED_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScxL5sl4xb8qLBb5jDBMB5ksCeXrU0t5Q0DM1FVaDHxU8qqsw/viewform?embedded=true';
// Privacy rule: never publish parcelación names in client-facing website copy.
const GUARNE_CASA_HERO = 'assets/guarne-casa-gallery/01B_Casa_Guarne_Hero_16x9.jpg';
const GUARNE_CASA_PHOTOS = [
  ['01_Casa_Guarne_Fachada.jpg', 'Fachada principal de la casa campestre en Guarne con acceso en gravilla y jardines', 'Fachada principal'],
  ['02_Casa_Guarne_Sala_Deck.jpg', 'Sala principal con ventanales de piso a techo hacia el deck', 'Sala y deck'],
  ['03_Casa_Guarne_Area_Social.jpg', 'Área social abierta con sala, cocina y salida al deck', 'Área social abierta'],
  ['05_Casa_Guarne_Cocina.jpg', 'Cocina abierta con isla y campana central', 'Cocina con isla'],
  ['08_Casa_Guarne_Comedor.jpg', 'Comedor integrado con la sala y la escalera', 'Comedor'],
  ['06_Casa_Guarne_Alcoba.jpg', 'Alcoba amplia con buena iluminación natural', 'Alcoba'],
  ['07_Casa_Guarne_Terraza.jpg', 'Terraza amplia con baranda y vista a la zona verde', 'Terraza'],
  ['09_Casa_Guarne_Vista_Montanas.jpg', 'Vista a las montañas desde el balcón', 'Vista a las montañas'],
  ['04_Casa_Guarne_Sendero_Jardin.jpg', 'Sendero en piedra entre los jardines de la propiedad', 'Sendero de jardín']
].map(([file, alt, caption]) => ({ src: `assets/guarne-casa-gallery/${file}`, alt, caption }));
const ESTRELLA_HERO = 'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTc2LTMyXzI0NDIuanBlZyIsImVkaXRzIjp7Im5vcm1hbGlzZSI6dHJ1ZSwicm90YXRlIjowLCJyZXNpemUiOnsid2lkdGgiOjk3OSwiaGVpZ2h0Ijo3NDMsImZpdCI6ImNvbnRhaW4iLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjoxfX19fQ==';
const ESTRELLA_PHOTOS = [
  ESTRELLA_HERO,
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDAyLTM2MzVfOTE5MS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTgwLTE4NTZfOTI1NC5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTgyLTA0MzRfMTQyNy5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTgzLTkwMzhfMzc5NS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTg1LTgxNDhfNTMyNC5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTg4LTA4MjVfMTYyNC5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTkwLTIxOTNfMjYzOS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTkyLTM0MV8zMzU2LmpwZWciLCJlZGl0cyI6eyJub3JtYWxpc2UiOnRydWUsInJvdGF0ZSI6MCwicmVzaXplIjp7IndpZHRoIjo5NzksImhlaWdodCI6NzQzLCJmaXQiOiJjb250YWluIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MX19fX0=',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTk0LTI5NTdfOTQxNS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgwOTk2LTI4NTFfOTg5OC5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDAwLTM5MDlfMjM1My5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDA0LTEzNDJfNjE5MS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDA2LTAxMTlfOTE5MS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDA3LTg5MTNfNzcyNy5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDA5LTg2MTlfNzc4NS5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDExLTkyNDRfODQ4My5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDEzLTY4NTZfMjE2LmpwZWciLCJlZGl0cyI6eyJub3JtYWxsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19',
  'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9ncl9jYXNhX2NhbXBlc3RyZV9lbl9wYXJjZWxhY2lvbl8xNzM2OTgxMDE1LTQ3MzlfODU0Ny5qcGVnIiwiZWRpdHMiOnsibm9ybWFsaXNlIjp0cnVlLCJyb3RhdGUiOjAsInJlc2l6ZSI6eyJ3aWR0aCI6OTc5LCJoZWlnaHQiOjc0MywiZml0IjoiY29udGFpbiIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjF9fX19'
].map((src, index) => ({
  src,
  alt: index === 0 ? 'Fachada principal de la casa campestre en La Estrella' : `Vista ${index + 1} de la casa campestre en La Estrella`,
  caption: index === 0 ? 'Fachada principal' : 'Recorrido por la propiedad'
}));

const ESTRELLA_EDITED_PHOTOS = [
  ['02_La_Estrella_Main_Entrance.jpg', 'Entrada principal de la casa', 'Entrada principal'],
  ['05_La_Estrella_Covered_Parking.jpg', 'Zona de parqueadero cubierto', 'Parqueadero cubierto'],
  ['06_La_Estrella_Driveway.jpg', 'Acceso y camino de entrada', 'Acceso a la propiedad'],
  ['07_La_Estrella_Front_Exterior.jpg', 'Fachada exterior de la propiedad', 'Fachada exterior'],
  ['08_La_Estrella_Front_Exterior_And_Lot.jpg', 'Fachada y terreno alrededor de la casa', 'Fachada y lote'],
  ['10_La_Estrella_Entrance_Exterior.jpg', 'Exterior junto a la entrada principal', 'Entrada exterior'],
  ['13_La_Estrella_Kitchen.jpg', 'Cocina abierta con isla', 'Cocina'],
  ['15_La_Estrella_Mountain_View_From_Window.jpg', 'Vista a las montañas desde una ventana', 'Vista a las montañas'],
  ['16_La_Estrella_Bathroom_One.jpg', 'Primer baño', 'Baño'],
  ['22_La_Estrella_Bedroom_One.jpg', 'Primera alcoba', 'Alcoba'],
  ['23_La_Estrella_Entry_Door_Interior.jpg', 'Puerta de entrada vista desde el interior', 'Acceso interior'],
  ['24_La_Estrella_Interior_Hallway.jpg', 'Pasillo interior', 'Pasillo interior'],
  ['25_La_Estrella_Bathroom_Two.jpg', 'Segundo baño', 'Baño'],
  ['28_La_Estrella_Bedroom_Three.jpg', 'Alcoba con ventana hacia el exterior', 'Alcoba'],
  ['32_La_Estrella_Built_In_Closet_One.jpg', 'Clóset empotrado en madera', 'Clóset empotrado'],
  ['39_La_Estrella_Bathroom_Three.jpg', 'Tercer baño', 'Baño'],
  ['40_La_Estrella_Bedroom_With_Mountain_View.jpg', 'Alcoba con vista a las montañas', 'Alcoba con vista'],
  ['42_La_Estrella_Vaulted_Room.jpg', 'Espacio con techo alto en madera', 'Espacio con techo alto'],
  ['48_La_Estrella_Bedroom_Seven.jpg', 'Vista adicional de una alcoba', 'Alcoba']
].map(([file, alt, caption]) => ({
  src: `assets/estrella-gallery-v1/${file}`,
  alt,
  caption
}));

const ESTRELLA_NEW_PHOTOS = [
  ['54_La_Estrella_Open_Plan_Living_Dining.jpg', 'Perspectiva del comedor y la sala en el espacio abierto', 'Área social abierta'],
  ['52_La_Estrella_Open_Plan_Wide.jpg', 'Vista amplia de la cocina, el comedor y la sala integrados', 'Cocina, comedor y sala'],
  ['53_La_Estrella_Dining_Kitchen.jpg', 'Comedor principal conectado con la cocina', 'Comedor y cocina'],
  ['55_La_Estrella_Open_Plan_Alternate.jpg', 'Vista longitudinal del comedor y la sala', 'Comedor y sala'],
  ['56_La_Estrella_Living_Mountain_View.jpg', 'Sala y comedor con vista hacia las montañas', 'Sala, comedor y vista'],
  ['57_La_Estrella_Covered_Terrace.jpg', 'Terraza cubierta con vista panorámica', 'Terraza cubierta'],
  ['58_La_Estrella_Garden_Mountain_View.jpg', 'Jardín y paisaje montañoso de la propiedad', 'Jardines y entorno'],
  ['59_La_Estrella_Bedroom_Staged.jpg', 'Alcoba principal con propuesta de mobiliario', 'Alcoba principal'],
  ['60_La_Estrella_Bedroom_Second.jpg', 'Alcoba con techo de madera y luz natural', 'Alcoba'],
  ['61_La_Estrella_Primary_Bedroom.jpg', 'Alcoba principal con techo alto de madera', 'Alcoba principal'],
  ['62_La_Estrella_TV_Lounge.jpg', 'Sala de televisión con vista al jardín', 'Sala de televisión'],
  ['63_La_Estrella_Staged_Home_Office.jpg', 'Espacio flexible presentado como oficina', 'Oficina flexible'],
  ['64_La_Estrella_Staged_Open_Plan_From_Zip.jpg', 'Área social abierta con propuesta de mobiliario', 'Área social abierta']
].map(([file, alt, caption]) => ({
  src: `assets/estrella-gallery-v2/${file}`,
  alt,
  caption
}));

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const GENERAL_WHATSAPP = whatsappLink('Hola, Michelle. Me gustaría recibir información sobre sus servicios de bienes raíces en Texas o Colombia.');

const pages = {
  home: () => `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Jaramillo Real Estate</p>
        <h1>Bienes raíces entre Texas y Colombia</h1>
        <div class="rule"></div>
        <p class="lead">Acompaño a familias y compradores que buscan construir su próximo capítulo en Texas o volver a conectarse con Colombia a través de la propiedad raíz.</p>
        <div class="btn-row"><a class="btn" href="propiedades-colombia.html">Ver propiedades en Colombia</a><a class="btn secondary" href="bienes-raices-texas.html">Bienes raíces en Texas</a></div>
      </div>
      <div class="hero-media property-image"><img src="assets/bonilla/mountain-landscape.jpg" alt="Paisaje montañoso del Oriente Antioqueño" fetchpriority="high"></div>
    </section>
    <section class="section white"><div class="container split">
      <div><p class="eyebrow">Una historia entre dos lugares</p><h2>Raíces en Colombia. Vida y experiencia en Texas.</h2></div>
      <div class="editorial-note"><p>Soy Michelle Jaramillo, asesora inmobiliaria residencial en Texas y creadora de una nueva rama de promoción y acompañamiento inmobiliario en Colombia.</p><p>Mi trabajo nace de una conexión personal con ambos lugares: entiendo la vida que muchas familias han construido en Estados Unidos y también el deseo de conservar un vínculo real con Colombia.</p><a class="link-arrow" href="sobre-michelle.html">Conocer más sobre Michelle →</a><br><a class="link-arrow" href="buy-property-oriente-antioqueno.html" hreflang="en">Buying from abroad? Read it in English →</a></div>
    </div></section>
    <section class="section"><div class="container"><p class="eyebrow">Propiedades destacadas</p><h2>Propiedades para mirar con calma</h2><div class="property-grid">${propertyCards()}</div></div></section>
    <section class="section forest"><div class="container"><p class="eyebrow" style="color:#d9b594">A quién acompaño</p><h2>Decisiones importantes, con contexto y conversación.</h2><div class="audience-list">
      <div class="audience-item"><strong>Volver a conectarse</strong><span>Colombianos en Estados Unidos que desean tener un lugar propio cerca de sus raíces.</span></div>
      <div class="audience-item"><strong>Crear una nueva etapa</strong><span>Familias que contemplan retiro, temporadas en Colombia o una segunda vivienda.</span></div>
      <div class="audience-item"><strong>Comprar con claridad</strong><span>Personas que quieren explorar oportunidades sin presión y con información organizada.</span></div>
    </div><div class="btn-row"><a class="btn light" href="contacto.html">Conversemos sobre lo que busca</a></div></div></section>
  `,
  colombia: () => `
    ${pageHero('Propiedades en Colombia','Propiedades presentadas con fotografías auténticas, contexto local e información organizada para compradores que viven en Colombia o en el exterior.')}
    <section class="section"><div class="container"><p class="eyebrow">Disponibles ahora</p><h2>Oportunidades en Rionegro, Santuario, El Poblado, El Peñol, Guarne, La Estrella y Sabaneta</h2><div class="property-grid">${propertyCards()}</div><div class="editorial-note" style="margin-top:42px"><p>El portafolio seguirá creciendo con oportunidades en Guarne y otros sectores de Antioquia. Cada propiedad se incorpora cuando su información esencial y la autorización de promoción están confirmadas.</p></div></div></section>
    <section class="section forest"><div class="container split"><div><p class="eyebrow" style="color:#d9b594">Para propietarios</p><h2>¿Tiene una propiedad que podría encajar?</h2></div><div><p class="lead">Conozca los criterios concretos de compradores que actualmente buscan propiedad en Antioquia.</p><div class="btn-row"><a class="btn light" href="propiedades-que-buscamos.html">Ver lo que buscan nuestros compradores</a></div></div></div></section>
  `,
  buyerNeeds: () => `
    ${pageHero('Propiedades que buscamos','Búsquedas reales y activas de compradores que ya han compartido criterios concretos para su próxima propiedad en Antioquia.')}
    <section class="section white"><div class="container split buyer-intro"><div><p class="eyebrow">Una conexión directa</p><h2>Compradores con criterios claros. Propietarios sin cadenas de intermediarios.</h2></div><div><p class="lead">Si usted es propietario y su inmueble coincide con una de estas búsquedas, me gustaría conocerlo.</p><p>Antes de acordar cualquier promoción, nuestro equipo local visita la propiedad y confirma directamente con el propietario la autorización y las condiciones para presentarla.</p><p class="small muted">Para proteger la privacidad, estas búsquedas se presentan sin nombres ni datos personales. Los criterios pueden cambiar y cada posible coincidencia se confirma antes de avanzar.</p></div></div></section>
    <section class="section"><div class="container"><p class="eyebrow">Búsquedas activas</p><h2>Lo que necesitan nuestros compradores</h2><div class="buyer-grid">
      ${buyerNeedCard({number:'01', title:'Lote individual para vivienda y caballos', location:'Guarne, Rionegro y corredor hacia el aeropuerto', budget:'Hasta $630 millones COP', facts:['Área mínima aproximada de 2.600–2.700 m²','Matrícula individual; no proindiviso','Espacio y condiciones para mantener dos caballos','Sectores de interés: Guarne, Bonita, Rionegro y El Porvenir']})}
      ${buyerNeedCard({number:'02', title:'Casa campestre de un solo nivel', location:'El Retiro o veredas cercanas', budget:'Hasta $1.100 millones COP', facts:['Aproximadamente 1.500 m² de zona verde','Entre 160 y 200 m² de construcción','Dos habitaciones más estudio','Muy buena luz natural','Preferiblemente en parcelación o unidad con seguridad']})}
      ${buyerNeedCard({number:'03', title:'Finca para residencia principal', location:'Guarne, Marinilla o Rionegro', budget:'Hasta $430 millones COP', facts:['Tres o cuatro habitaciones','Dos baños y cocina integral','Todos los servicios','Escritura 100 % individual; no proindiviso','Compra con recursos propios o posibilidad de permuta por casa en El Carmen de Viboral']})}
      ${buyerNeedCard({number:'04', title:'Finca lista para habitar en clima cálido', location:'Antioquia · sector de fácil acceso', budget:'Hasta $800 millones COP', facts:['Piscina','Lista para habitar, sin remodelación importante','Acceso pavimentado o en muy buenas condiciones','Parqueadero amplio','Compra con recursos propios']})}
      ${buyerNeedCard({number:'05', title:'Finca, apartamento o lote cerca de Medellín', location:'Medellín y municipios cercanos · Guarne incluido', budget:'Entre $277 y $369 millones COP aprox.', facts:['Abierto a finca, apartamento o lote','Presupuesto máximo aproximado de $369 millones COP','Compra prevista en los próximos 0–3 meses','Cuenta con recursos propios','Puede evaluar opciones de pago o financiación']})}
    </div><p class="criteria-date">Criterios revisados con base en búsquedas activas al 19 de septiembre de 2026.</p></div></section>
    <section class="section white"><div class="container owner-submit"><div><p class="eyebrow">Para propietarios</p><h2>¿Su propiedad coincide?</h2><p class="lead">Envíeme la información esencial y revisaremos si corresponde con una búsqueda activa.</p></div><div class="owner-checklist"><span>01 · Municipio y sector general</span><span>02 · Precio de venta</span><span>03 · Área del lote y de la construcción</span><span>04 · Distribución y servicios</span><span>05 · Fotografías actuales</span></div><div class="btn-row"><a class="btn" href="${whatsappLink('Hola, Michelle. Soy propietario(a) de una propiedad en Antioquia que podría coincidir con una de las búsquedas publicadas. Está ubicada en [MUNICIPIO / SECTOR], tiene [ÁREA] y el precio es [PRECIO].')}" target="_blank" rel="noopener">Presentar mi propiedad por WhatsApp</a></div><p class="small muted" style="margin-top:18px">No publique aquí la dirección exacta, documentos de identidad ni datos sensibles. Michelle solicitará la información adicional de manera privada si existe una posible coincidencia.</p></div></section>
  `,
  texas: () => `
    ${pageHero('Bienes raíces en Texas','Acompañamiento residencial para comprar, vender o planear su próximo paso en Texas, con una comunicación cercana y un proceso claro.')}
    <section class="section white"><div class="container split"><div><p class="eyebrow">Servicio residencial</p><h2>Una guía tranquila para decisiones que sí pesan.</h2></div><div><p>Continúo atendiendo a compradores y vendedores residenciales en Texas a través de United Real Estate DFW. Mi enfoque es escuchar primero, explicar cada etapa con honestidad y mantener el proceso organizado desde la primera conversación hasta el cierre.</p><p>Si está considerando comprar, vender o simplemente prepararse para un cambio futuro, podemos comenzar con una conversación sobre sus prioridades, presupuesto y tiempos.</p><div class="btn-row"><a class="btn" href="contacto.html">Hablar con Michelle</a></div></div></div></section>
    <section class="section"><div class="container"><p class="eyebrow">Cómo puedo ayudar</p><div class="detail-grid"><article><h3>Comprar</h3><p>Definir prioridades, explorar opciones y comprender cada paso de la compra.</p></article><article><h3>Vender</h3><p>Preparar la propiedad, establecer una estrategia de presentación y acompañar las negociaciones.</p></article><article><h3>Planear</h3><p>Conversar sobre tiempos, presupuesto y preparación antes de tomar una decisión.</p></article><article><h3>Conectar Texas y Colombia</h3><p>Entender las necesidades de familias cuya vida, patrimonio y proyectos abarcan ambos países.</p></article></div></div></section>
  `,
  about: () => `
    ${pageHero('Sobre Michelle','Una asesora inmobiliaria, una colombiana en Texas y una forma muy personal de unir dos lugares que son parte de la misma historia.')}
    <section class="section white"><div class="container split"><div><p class="eyebrow">Michelle Jaramillo</p><h2>Este proyecto también es una forma de volver.</h2><div class="rule"></div><p class="lead">Mi vida está construida entre Texas y Colombia, y mi trabajo inmobiliario también.</p></div><div><p>Soy asesora inmobiliaria residencial en Texas y estoy desarrollando una rama enfocada en promocionar propiedades en Guarne y el Oriente Antioqueño.</p><p>Quiero ayudar especialmente a colombianos que viven en Estados Unidos y sueñan con comprar, retirarse o crear un segundo hogar en Colombia. Conozco la emoción detrás de ese sueño, pero también la importancia de hacer preguntas, entender el contexto y avanzar con claridad.</p><p>Mi intención es que cada propiedad se presente con calidez y hechos concretos; y que cada conversación se sienta personal, nunca como una venta apresurada.</p><div class="btn-row"><a class="btn" href="contacto.html">Conversemos</a></div></div></div></section>
  `,
  contact: () => `
    ${pageHero('Conversemos','Cuénteme qué está buscando, dónde vive y en qué etapa se encuentra. La primera conversación es para entender su idea con calma.')}
    <section class="section white"><div class="container split"><div><p class="eyebrow">Contacto</p><h2>Una conversación puede ser el primer paso.</h2><div class="rule"></div><p>Puede escribirme por WhatsApp, completar el formulario o enviarme un correo. También puede conocer las propiedades y el trabajo detrás del proyecto en Instagram y Facebook.</p><p><strong>WhatsApp:</strong> <a href="${GENERAL_WHATSAPP}" target="_blank" rel="noopener">+1 (704) 488-1409</a><br><strong>Correo:</strong> <a href="mailto:${EMAIL_ADDRESS}">${EMAIL_ADDRESS}</a><br><strong>Instagram:</strong> <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">@jaramillorealestate</a><br><strong>Facebook:</strong> <a href="${FACEBOOK_URL}" target="_blank" rel="noopener">Jaramillo Real Estate</a></p><div class="btn-row"><a class="btn" href="${GENERAL_WHATSAPP}" target="_blank" rel="noopener">Escribir por WhatsApp</a><a class="btn secondary" href="${GOOGLE_FORM_URL}" target="_blank" rel="noopener">Completar formulario</a><a class="btn secondary" href="mailto:${EMAIL_ADDRESS}">Enviar un correo</a></div></div><div id="formulario"><p class="eyebrow">Solicitud de información</p><h2>Cuénteme qué está buscando</h2><p>Complete el formulario para que pueda darle seguimiento de manera organizada.</p><iframe class="google-form-embed" src="${GOOGLE_FORM_EMBED_URL}" title="Formulario de solicitud de información de Jaramillo Real Estate" loading="lazy">Cargar <a href="${GOOGLE_FORM_URL}">formulario de solicitud</a>.</iframe><p class="small muted">Si el formulario no aparece, <a href="${GOOGLE_FORM_URL}" target="_blank" rel="noopener">ábralo en una ventana nueva</a>.</p></div></div></section>
  `,
  // Added 12/14/2026: English page for buyers abroad (AI search visibility). No laws, taxes or market figures here (directory rule 9).
  buyersAbroad: () => `
    ${pageHero('Bilingual real estate agent for El Oriente Antioqueño','Michelle Jaramillo helps buyers in the U.S. and abroad find fincas, country homes, lots and apartments in eastern Antioquia and Medellín, Colombia, in English or Spanish.')}
    <section class="section white"><div class="container split"><div><p class="eyebrow">Who we are</p><h2>A bilingual agent in the U.S. and Colombia.</h2><div class="rule"></div><p class="lead">Jaramillo Real Estate is a family-run, bilingual real estate business working in both the United States and Colombia.</p></div><div><p>I'm Michelle Jaramillo, a licensed Texas real estate agent with United Real Estate, based in Dallas. My family is from Antioquia, and I focus on clients who live outside Colombia and want to buy property in El Oriente Antioqueño: Guarne, Rionegro, El Peñol, Guatapé, Santuario, El Carmen de Viboral, La Ceja, El Retiro and San Luis, plus Medellín, Envigado and Sabaneta.</p><p>I handle the conversation in English or Spanish from the U.S. In Antioquia, my father, Nicolás Jaramillo, shows every property in person.</p><div class="btn-row"><a class="btn" href="${whatsappLink('Hi Michelle, I live outside Colombia and I\'m interested in buying property in El Oriente Antioqueño.')}" target="_blank" rel="noopener">Message Michelle on WhatsApp</a></div></div></div></section>
    <section class="section"><div class="container"><p class="eyebrow">How it works</p><h2>Buying in Antioquia from abroad, step by step.</h2><div class="detail-grid">
      <article><h3>1. Tell us what you're looking for</h3><p>Area, type of property, budget and timing. A short WhatsApp message or phone call is enough to start.</p></article>
      <article><h3>2. Review real options</h3><p>We send properties that match, each with photos, video and its own listing page, so you can compare calmly from home.</p></article>
      <article><h3>3. Share proof of funds</h3><p>For buyers outside Colombia, we confirm proof of funds before sharing a property's exact location. It protects owners and keeps every visit serious.</p></article>
      <article><h3>4. Visit in person</h3><p>When you're in Colombia, we line up your favorite properties on the same day so you can see several in one trip.</p></article>
    </div></div></section>
    <section class="section"><div class="container"><p class="eyebrow">Available now</p><h2>Properties in El Oriente Antioqueño and Medellín</h2><p class="small muted">Listing pages are in Spanish. Message us on WhatsApp and we'll walk you through any property in English.</p><div class="property-grid">${propertyCards()}</div></div></section>
    <section class="section white"><div class="container"><p class="eyebrow">Questions</p><h2>Frequently asked questions</h2><div class="detail-grid">
      <article><h3>Do you work with buyers who live outside Colombia?</h3><p>Yes. Our main focus is clients who live in the United States or elsewhere abroad and want to buy property in Colombia.</p></article>
      <article><h3>Do you speak English?</h3><p>Yes. Michelle works in English and Spanish, and so does our team in Colombia.</p></article>
      <article><h3>Which areas do you cover?</h3><p>El Oriente Antioqueño (Guarne, Rionegro, El Peñol, Guatapé, Santuario, El Carmen de Viboral, La Ceja, El Retiro, San Luis) and the Medellín area, including Envigado and Sabaneta.</p></article>
      <article><h3>What kind of properties?</h3><p>Fincas, country homes (casas campestres), lots, apartments and small hospitality businesses such as countryside hotels.</p></article>
      <article><h3>How do visits work?</h3><p>Visits are in person, with Nicolás Jaramillo in Antioquia. We schedule them for when you're in Colombia and group several properties on one day.</p></article>
      <article><h3>How do I get started?</h3><p>Message Michelle on WhatsApp at +1 (704) 488-1409 and tell her what you're looking for.</p></article>
    </div></div></section>
    <section class="section forest"><div class="container split"><div><p class="eyebrow" style="color:#d9b594">En español</p><h2>¿Vive fuera de Colombia y quiere comprar en el Oriente Antioqueño?</h2></div><div><p class="lead">Michelle Jaramillo es asesora inmobiliaria bilingüe en Estados Unidos y Colombia. Acompaña a compradores que viven en el exterior a encontrar fincas, casas campestres, lotes y apartamentos en el Oriente Antioqueño y Medellín.</p><div class="btn-row"><a class="btn light" href="${whatsappLink('Hola, Michelle. Vivo fuera de Colombia y me interesa comprar propiedad en el Oriente Antioqueño.')}" target="_blank" rel="noopener">Escribir por WhatsApp</a></div></div></div></section>
  `,
  // PAUSED 12/10/2026: page data kept for restoring; hotel-campestre-guarne.html now redirects to propiedades-colombia.html
  casaSpaSantaElena: () => propertyPage({"draft": "DISPONIBLE", "name": "Casa campestre con spa privado en Santa Elena", "location": "Santa Elena, Antioquia, Colombia", "price": "$1.830 millones COP", "usd": "Se vende amoblada, con todo. Se recibe apartamento de hasta $700 millones como parte de pago.", "heroImage": "assets/casa-spa-santa-elena/01.webp", "heroAlt": "Casa campestre de dos niveles en gris oscuro con ventanas de madera, parqueadero cubierto y jardín", "storyHeading": "Su propio spa, en casa.", "story": "Sauna, turco y jacuzzi sin salir de la casa. Son 320 m² en dos niveles, en un lote plano de 1.480 m² en Santa Elena, con zona social de doble altura, madera, ladrillo, acero y un deck que se abre al jardín. Se entrega amoblada: usted llega con la maleta.", "facts": ["320 m²", "1.480 m²", "4 habitaciones", "4 baños", "Sauna, turco y jacuzzi", "8 parqueaderos"], "labels": ["Área construida, dos niveles", "Área del lote", "La principal con jacuzzi", "Según el propietario", "Spa privado", "2 cubiertos y 6 al descubierto"], "hideRecorrido": true, "gallery": [{"src": "assets/casa-spa-santa-elena/01.webp", "alt": "Casa campestre de dos niveles en gris oscuro con ventanas de madera, parqueadero cubierto y jardín", "caption": "La casa y el jardín"}, {"src": "assets/casa-spa-santa-elena/02.webp", "alt": "Jacuzzi negro de hidromasaje con borde en madera", "caption": "Jacuzzi"}, {"src": "assets/casa-spa-santa-elena/03.webp", "alt": "Sauna enchapado en madera con calentador de piedras", "caption": "Sauna"}, {"src": "assets/casa-spa-santa-elena/04.webp", "alt": "Turco revestido en piedra con banca", "caption": "Turco"}, {"src": "assets/casa-spa-santa-elena/05.webp", "alt": "Zona social de doble altura con comedor, cocina abierta y estructura en acero", "caption": "Zona social de doble altura"}, {"src": "assets/casa-spa-santa-elena/06.webp", "alt": "Cocina con barra en madera, estufa a gas y cava para vinos", "caption": "Cocina con barra y cava"}, {"src": "assets/casa-spa-santa-elena/07.webp", "alt": "Alcoba principal con cama en madera y puertas al balcón", "caption": "Alcoba principal con balcón"}, {"src": "assets/casa-spa-santa-elena/08.webp", "alt": "Alcoba principal con sala de estar y televisor empotrado", "caption": "Alcoba principal"}, {"src": "assets/casa-spa-santa-elena/09.webp", "alt": "Jacuzzi integrado a la alcoba principal", "caption": "Jacuzzi integrado a la alcoba"}, {"src": "assets/casa-spa-santa-elena/10.webp", "alt": "Alcoba esquinera con ventanales al jardín y escritorio", "caption": "Alcoba con vista al verde"}, {"src": "assets/casa-spa-santa-elena/11.webp", "alt": "Alcoba con mueble empotrado y ventanal", "caption": "Alcoba con mueble empotrado"}, {"src": "assets/casa-spa-santa-elena/12.webp", "alt": "Baño con ducha en piedra y lavamanos sobre madera", "caption": "Baño en piedra y madera"}, {"src": "assets/casa-spa-santa-elena/13.webp", "alt": "Pasarela en madera del segundo nivel con techo de luz y muro en ladrillo", "caption": "Pasarela del segundo nivel"}, {"src": "assets/casa-spa-santa-elena/14.webp", "alt": "Deck en madera cubierto junto a la zona social", "caption": "Deck en madera"}, {"src": "assets/casa-spa-santa-elena/15.webp", "alt": "Jardín plano con cerco vivo y cielo abierto", "caption": "Jardín plano"}, {"src": "assets/casa-spa-santa-elena/16.webp", "alt": "Entrada lateral con gravilla blanca, flores y parqueadero cubierto", "caption": "Entrada y parqueadero"}], "detailsHeading": "Características de la casa", "fullDetails": [["Área", "320 m² construidos en dos niveles, en un lote de 1.480 m², según el propietario."], ["Spa privado", "Sauna en madera, turco en piedra y jacuzzi de hidromasaje."], ["Zona social", "Sala, comedor y cocina integrados en doble altura, con barra, cava para vinos y muro en ladrillo a la vista."], ["Habitaciones", "4 habitaciones y 4 baños. La principal tiene balcón y jacuzzi integrado."], ["Exteriores", "Deck en madera de 29 m², jardín plano y cerco vivo alrededor del lote."], ["Construcción", "Construida entre 2022 y 2025."], ["Tecnología y seguridad", "Domótica, cámaras y portón eléctrico."], ["Servicios", "Acueducto, energía, gas, internet y pozo séptico. Sin cuota de administración."], ["Parqueadero", "8 en total, 2 de ellos cubiertos. Vía pavimentada hasta la entrada."], ["Mobiliario", "Se vende amoblada, con todo."], ["Precio y forma de pago", "$1.830 millones COP, de contado. El propietario recibe un apartamento de hasta $700 millones como parte de pago, en Altos de Las Palmas o El Poblado."], ["Condiciones generales", "Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar."]], "accessHeading": "Santa Elena, Antioquia", "access": "A unos 12 minutos del parque de Santa Elena y a unos 35 minutos del aeropuerto José María Córdova, según el tráfico. Las visitas son con cita previa, con mi papá, Nicolás Jaramillo. La ubicación exacta se comparte al agendar la visita.", "hideUses": true, "details": false}),
  casaVistaPoblado: () => propertyPage({draft:'DISPONIBLE',name:"Casa con vista a la ciudad en El Poblado",location:'El Poblado, Medellín, Colombia',price:"$4.800 millones COP",usd:'Precio negociable, en pesos colombianos. Se evalúa finca en Guatapé u otra propiedad como parte de pago.',heroImage:"assets/casa-vista-el-poblado/01.webp",heroAlt:"Jacuzzi en el deck con vista a Medellín y a las montañas",storyHeading:"Medellín a tus pies, desde el jacuzzi y desde la cama.",story:"Una casa de 480 m² en El Poblado, en un lote de 1.800 m² lleno de jardín. La sala y el comedor se abren al verde, la cocina se integra con la terraza y el deck termina en un jacuzzi con toda la ciudad al frente. Una de las alcobas tiene techo en vigas de madera y un ventanal con la misma vista.",facts:["480 m²","1.800 m²","5 habitaciones","4 parqueaderos","Estrato 6","2016"],labels:["Área construida aproximada","Área del lote","Una se usa como gimnasio u oficina","Con espacio para más carros al descubierto","Unidad residencial","Año de construcción"],hideRecorrido:true,gallery:[{"src": "assets/casa-vista-el-poblado/01.webp", "alt": "Jacuzzi en el deck con vista a Medellín y a las montañas", "caption": "Jacuzzi con vista a la ciudad"}, {"src": "assets/casa-vista-el-poblado/02.webp", "alt": "Fachada blanca con ventanales de piso a techo y jardín", "caption": "La casa y el jardín"}, {"src": "assets/casa-vista-el-poblado/03.webp", "alt": "Comedor con puertas de vidrio abiertas al jardín y a las montañas", "caption": "Comedor"}, {"src": "assets/casa-vista-el-poblado/04.webp", "alt": "Sala amplia con pared en piedra natural", "caption": "Sala"}, {"src": "assets/casa-vista-el-poblado/05.webp", "alt": "Cocina integral con mesón blanco e isla", "caption": "Cocina"}, {"src": "assets/casa-vista-el-poblado/06.webp", "alt": "Terraza cubierta con puertas plegables abiertas a la cocina", "caption": "Terraza y cocina integradas"}, {"src": "assets/casa-vista-el-poblado/07.webp", "alt": "Terraza cubierta con sala exterior y televisor", "caption": "Sala de la terraza"}, {"src": "assets/casa-vista-el-poblado/08.webp", "alt": "Deck en madera con barra y horno de ladrillo", "caption": "Barra y horno de ladrillo"}, {"src": "assets/casa-vista-el-poblado/09.webp", "alt": "Alcoba con techo de vigas en madera y vista a la ciudad", "caption": "Alcoba con vista"}, {"src": "assets/casa-vista-el-poblado/10.webp", "alt": "Ventanal de la alcoba con vista a Medellín", "caption": "La vista desde la alcoba"}, {"src": "assets/casa-vista-el-poblado/11.webp", "alt": "Puente de madera sobre el estanque del jardín", "caption": "Jardín con estanque"}, {"src": "assets/casa-vista-el-poblado/12.webp", "alt": "Deck y terraza vistos desde el jardín", "caption": "El deck desde el jardín"}, {"src": "assets/casa-vista-el-poblado/13.webp", "alt": "Jacuzzi iluminado de noche con las luces de Medellín al fondo", "caption": "La noche desde el deck"}],detailsHeading:'Características de la casa',fullDetails:[["Área", "Unos 480 m² construidos en un lote de 1.800 m², según el propietario."], ["La casa", "Construida en 2016. Tres niveles suaves, separados por tramos de 5 a 6 escalones. 5 habitaciones: 4 con baño privado y una que hoy se usa como gimnasio u oficina."], ["Zona social", "Sala con pared en piedra natural, comedor con ventanales al jardín y cocina integral con isla que se abre a la terraza."], ["Exteriores", "Deck en madera con jacuzzi, terraza cubierta, barra con horno de ladrillo, jardines, estanque con puente y vista a Medellín y a las montañas."], ["Espacio adicional", "Cuarto útil de 3 x 4 metros."], ["Estado actual", "La casa está arrendada hasta marzo. La entrega se acuerda con el propietario."], ["Parqueaderos", "4 parqueaderos, con espacio para más carros al descubierto."], ["Estrato, administración y predial", "Estrato 6. Administración de $1.800.000 mensuales y predial de unos $7 millones por trimestre, según el propietario."], ["Mobiliario", "La casa se vende sin muebles. El propietario tiene muebles disponibles que se pueden negociar aparte."], ["Precio", "$4.800 millones COP, negociables. El propietario evalúa recibir una finca en Guatapé u otra propiedad como parte de pago."], ["Condiciones generales", "Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar."]],accessHeading:'El Poblado, Medellín',access:"Las visitas en Medellín las hacemos los jueves con mi papá, Nicolás Jaramillo. La ubicación exacta se comparte al agendar la visita.",hideUses:true,details:false}),
  hotel: () => propertyPage({
  "draft": "DISPONIBLE · ACTIVO HOTELERO",
  "name": "Hotel campestre en Guarne",
  "location": "Guarne · Antioquia, Colombia",
  "price": "$6.600.000.000 COP",
  "usd": "Precio de venta en pesos colombianos. Consulte las condiciones e inventario incluido.",
  "heroImage": "assets/hotel-campestre-guarne/aerial-edited.jpg",
  "heroAlt": "Vista aérea de la casa principal, las seis cabañas y los terrenos",
  "facts": [
    "13.026 m² · 3,22 acres",
    "400 m² · 4.306 ft²",
    "4 habitaciones",
    "6 cabañas",
    "3 con jacuzzi",
    "2 estanques"
  ],
  "labels": [
    "Lote · 140.211 ft²",
    "Casa principal",
    "En la casa principal",
    "Alojamiento independiente",
    "Cabañas con jacuzzi",
    "Terreno y cultivos"
  ],
  "story": "Una propiedad hotelera en Guarne que reúne una casa principal de dos niveles, seis cabañas independientes y espacios para recibir huéspedes y grupos en un entorno verde. El lote de 13.026 m² —3,22 acres— integra piscina climatizada, una amplia zona cubierta para eventos, bar independiente, cocina industrial, dos estanques y zonas de cultivo. Además, dos edificaciones auxiliares aportan siete habitaciones adicionales: cuatro con baño privado y tres que comparten un baño.",
  "uses": [
    "Alojamiento turístico",
    "Eventos y encuentros",
    "Estadías de grupos"
  ],
  "detailsHeading": "Distribución y características de la propiedad",
  "fullDetails": [
    [
      "Casa principal",
      "Casa de dos niveles con 400 m² (4.306 ft²), cuatro habitaciones, sala, comedor, cocina y amplias áreas sociales. El área indicada corresponde a la casa principal; no al total construido del complejo."
    ],
    [
      "Seis cabañas independientes",
      "Seis unidades de alojamiento independientes; tres cuentan con jacuzzi. Los espacios y la distribución pueden conocerse durante una visita."
    ],
    [
      "Alojamiento adicional",
      "Dos edificaciones auxiliares suman siete habitaciones adicionales a la propiedad. Una edificación cuenta con cuatro habitaciones, cada una con baño privado y cama doble. La otra dispone de tres habitaciones que comparten un baño."
    ],
    [
      "Piscina, eventos y bar",
      "Piscina climatizada, amplia zona cubierta para eventos y bar independiente para huéspedes y encuentros sociales."
    ],
    [
      "Cocina y terreno",
      "Cocina industrial para atender grupos, además de dos estanques y zonas de cultivo dentro del lote de 13.026 m² (140.211 ft²)."
    ],
    [
      "Condiciones de venta",
      "Precio solicitado: $6.600.000.000 COP. Consulte de forma privada el inventario incluido y las condiciones de entrega. La información financiera y los permisos de operación deberán revisarse dentro de la debida diligencia del comprador."
    ],
    [
      "Espacio para animales o caballos",
      "Una edificación independiente ofrece potencial para adecuar seis pesebreras o espacios para animales. La viabilidad de la adecuación y del uso previsto deberá determinarse según las necesidades del comprador."
    ]
  ],
  "access": "Ubicada en Guarne, Antioquia. La ruta de acceso, el punto de encuentro y la dirección exacta se comparten al coordinar una visita.",
  "gallery": [
    {
      "src": "assets/hotel-campestre-guarne/aerial-edited.jpg",
      "alt": "Vista aérea de la casa principal, las seis cabañas y los terrenos",
      "caption": "Vista aérea de la casa principal, las seis cabañas y los terrenos"
    },
    {
      "src": "assets/hotel-campestre-guarne/main-house.jpg",
      "alt": "Casa principal y zona de piscina",
      "caption": "Casa principal y zona de piscina"
    },
    {
      "src": "assets/hotel-campestre-guarne/living.jpg",
      "alt": "Sala y áreas sociales de la casa principal",
      "caption": "Sala y áreas sociales de la casa principal"
    },
    {
      "src": "assets/hotel-campestre-guarne/dining.jpg",
      "alt": "Comedor de la casa principal",
      "caption": "Comedor de la casa principal"
    },
    {
      "src": "assets/hotel-campestre-guarne/kitchen.jpg",
      "alt": "Cocina de la casa principal",
      "caption": "Cocina de la casa principal"
    },
    {
      "src": "assets/hotel-campestre-guarne/cabin-exterior.jpg",
      "alt": "Exterior y terraza de una cabaña independiente",
      "caption": "Exterior y terraza de una cabaña independiente"
    },
    {
      "src": "assets/hotel-campestre-guarne/jacuzzi.jpg",
      "alt": "Interior de cabaña con jacuzzi privado",
      "caption": "Interior de cabaña con jacuzzi privado"
    },
    {
      "src": "assets/hotel-campestre-guarne/night-cabin.jpg",
      "alt": "Exterior de una cabaña al anochecer",
      "caption": "Exterior de una cabaña al anochecer"
    },
    {
      "src": "assets/hotel-campestre-guarne/pool.jpg",
      "alt": "Piscina climatizada",
      "caption": "Piscina climatizada"
    },
    {
      "src": "assets/hotel-campestre-guarne/pool-aerial.jpg",
      "alt": "Vista aérea de la piscina y las áreas sociales",
      "caption": "Vista aérea de la piscina y las áreas sociales"
    },
    {
      "src": "assets/hotel-campestre-guarne/pavilion.jpg",
      "alt": "Zona cubierta junto a la piscina",
      "caption": "Zona cubierta junto a la piscina"
    },
    {
      "src": "assets/hotel-campestre-guarne/bar.jpg",
      "alt": "Bar independiente y espacio social exterior",
      "caption": "Bar independiente y espacio social exterior"
    },
    {
      "src": "assets/hotel-campestre-guarne/industrial-kitchen.jpg",
      "alt": "Cocina industrial",
      "caption": "Cocina industrial"
    },
    {
      "src": "assets/hotel-campestre-guarne/auxiliary-exterior.jpg",
      "alt": "Edificación exterior con potencial para adecuar seis espacios para animales o caballos",
      "caption": "Edificación con potencial para seis pesebreras"
    }
  ],
  "recorridoHeading": "Recorrido por el alojamiento y los espacios auxiliares",
  "videos": [],
  "hideRecorrido": true
}),
  template: () => propertyPage({
    draft: 'PLANTILLA DE PROPIEDAD — NO PUBLICAR', name: '[NOMBRE DE LA PROPIEDAD]', location: '[MUNICIPIO, DEPARTAMENTO]', price: '[PRECIO EN COP]', usd: '[CONVERSIÓN USD APROXIMADA + FECHA/TASA]', story: '[DESCRIPCIÓN BREVE: cómo se vive o se puede usar la propiedad, sin exageraciones.]', facts: ['[Área del lote]','[Área construida]','[Habitaciones]','[Baños]','[Parqueaderos]','[Tiempo a punto clave]'], uses: ['[Uso confirmado 1]','[Uso confirmado 2]','[Uso confirmado 3]'], details: true
  }),
  billares: () => propertyPage({
    draft:'DISPONIBLE · PRECIO NEGOCIABLE',
    name:'Local de billares en Guarne',
    location:'Guarne, Antioquia · a tres cuadras del parque principal',
    price:'$750.000.000 COP',
    usd:'Precio negociable · venta del inmueble',
    heroImage:'assets/billares-guarne/01-salon.webp',
    heroAlt:'Salón de billares con mesas de juego y barra en el local de Guarne',
    storyHeading:'217 m² a solo tres cuadras del parque principal',
    story:'Este local comercial en el nivel inferior reúne un salón de billares, una barra y áreas de bebidas y almacenamiento en un mismo espacio de 217 m². Actualmente se encuentra en operación y está ubicado a solo tres cuadras del parque principal de Guarne. Una oportunidad para conocer de cerca su distribución y evaluar cómo se ajusta a su proyecto.',
    facts:['217 m²','2.336 ft² aprox.','3 cuadras','Nivel inferior'],
    labels:['Área del local','Equivalencia de área','Del parque principal','Ubicación en el edificio'],
    hideRecorrido:true,
    hideUses:true,
    detailsHeading:'Conozca el local',
    fullDetails:[
      ['Salón y barra','El espacio cuenta con un salón de billares, zona de mesas y una barra de atención, como se aprecia en la galería.'],
      ['Área de bebidas y almacenamiento','El área de bebidas y almacenamiento forma parte del mismo local. Si desea ver más imágenes, escríbame por WhatsApp.'],
      ['Ubicación central','A tres cuadras del parque principal de Guarne. El acceso al local se encuentra en el nivel inferior del edificio.'],
      ['Precio y visitas','$750.000.000 COP, negociables. Escríbame para conversar sobre las condiciones de venta del inmueble y coordinar una visita.']
    ],
    accessHeading:'Cerca del parque principal de Guarne',
    access:'Ubicado en la zona urbana de Guarne, Antioquia, a tres cuadras del parque principal. Las indicaciones de llegada se comparten al coordinar la visita.',
    gallery:[
      ['01-salon.webp','Vista amplia del salón de billares y la barra','Salón de billares']
    ].map(([file,alt,caption])=>({src:`assets/billares-guarne/${file}`,alt,caption})),
    details:false
  }),
  bonilla: () => propertyPage({
    draft:'DISPONIBLE · PRECIO NEGOCIABLE',
    name:'Finca en El Peñol',
    location:'El Peñol, Oriente antioqueño',
    price:'$680.000.000 COP · negociables',
    usd:'La equivalencia en USD se calculará con la tasa vigente el día de la consulta.',
    heroImage:'assets/bonilla/hero-exterior.jpg',
    heroAlt:'Vista elevada de la casa principal, los jardines y las montañas en la finca',
    ownerAuthorized:true,
    story:'Una finca de dos niveles para disfrutar la vida rural en El Peñol, rodeada de zonas verdes y paisaje montañoso. Cuenta con un deck cubierto amplio y un sendero que, según la información suministrada, permite llegar al embalse en aproximadamente cinco a siete minutos caminando. La propiedad no está ubicada frente al agua.',
    facts:['1.656 m² / 17.825 ft²','190 m² / 2.045 ft² aprox.','3','2','12–13 min','5–7 min a pie'],
    labels:['Lote','Construcción','Habitaciones','Baños','Desde la vía principal','Caminata al embalse'],
    uses:['Casa de descanso','Residencia permanente — según las necesidades del comprador'],
    detailsHeading:'Características informadas de la propiedad',
    fullDetails:[
      ['Construcción y espacios','Casa de dos niveles, con componentes en material y prefabricados, tres habitaciones, dos baños y un deck cubierto amplio. Las áreas y el estado técnico deberán verificarse durante la debida diligencia.'],
      ['Servicios y condiciones','Cuenta con servicios públicos e internet de Claro. La propiedad se encuentra desocupada y puede visitarse con aviso previo. No se reporta cuota de administración.'],
      ['Acceso','El recorrido desde la vía principal toma aproximadamente 12–13 minutos por una vía rural irregular, según la información recibida. Su estado puede variar con el clima.'],
      ['Entorno y embalse','Se reporta una caminata de aproximadamente 5–7 minutos por sendero hasta el embalse. La propiedad no es frente al agua; las condiciones de acceso o servidumbre deben verificarse como parte de la debida diligencia.']
    ],
    access:'Ubicada en El Peñol, Oriente antioqueño. El trayecto final se realiza por una vía rural irregular y se reporta a unos 12–13 minutos de la vía principal. La ruta exacta y el punto de encuentro se comparten únicamente al coordinar una visita.',
    videos:[
      {src:'assets/bonilla/mountain-view.mp4', title:'Vista del entorno montañoso'},
      {src:'assets/bonilla/entrance-gate.mp4', title:'Entrada a la propiedad'}
    ],
    gallery:[
      {src:'assets/bonilla/house-exterior.jpg', alt:'Fachada de la casa de dos niveles', caption:'Casa principal'},
      {src:'assets/bonilla/front-garden.jpg', alt:'Jardín frente a la casa principal', caption:'Exterior y jardín'},
      {src:'assets/bonilla/covered-deck.jpg', alt:'Deck cubierto amplio en madera', caption:'Deck cubierto'},
      {src:'assets/bonilla/upper-landing.jpg', alt:'Espacio interior en el segundo nivel', caption:'Segundo nivel'},
      {src:'assets/bonilla/kitchen.jpg', alt:'Cocina de la finca', caption:'Cocina'},
      {src:'assets/bonilla/living-room.jpg', alt:'Sala interior con chimenea pequeña', caption:'Sala'},
      {src:'assets/bonilla/bedroom-one.jpg', alt:'Primera habitación de la propiedad', caption:'Habitación'},
      {src:'assets/bonilla/bedroom-two.jpg', alt:'Segunda habitación de la propiedad', caption:'Habitación'},
      {src:'assets/bonilla/mountain-landscape.jpg', alt:'Paisaje montañoso visto desde la propiedad', caption:'Vista y entorno'},
      {src:'assets/bonilla/lawn-orchard.jpg', alt:'Zona verde y árboles de la propiedad', caption:'Zona verde'},
      {src:'assets/bonilla/side-exterior.jpg', alt:'Costado de la casa con las montañas al fondo', caption:'Exterior lateral'},
      {src:'assets/bonilla/rural-path.jpg', alt:'Camino rural junto a la casa', caption:'Acceso y entorno'}
    ],
    details:false
  }),
  estrella: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Casa campestre La Estrella',
    location:'La Estrella, Antioquia · sector Variante a Caldas',
    price:'$2.250.000.000 COP',
    usd:'La equivalencia en USD se calculará con la tasa vigente el día de la consulta.',
    heroImage:ESTRELLA_HERO,
    heroAlt:'Fachada amarilla y terraza de la casa campestre en La Estrella',
    ownerAuthorized:true,
    story:'Una casa campestre de un solo nivel, con amplios espacios para compartir, cocina abierta con isla y vistas hacia las montañas. Construida en 2007 y ubicada en una parcelación cerrada de La Estrella, combina el entorno verde con una distribución pensada para la vida familiar.',
    facts:['2.997 m² / 32.260 ft²','320 m² / 3.444 ft²','5','4','2 cubiertos + 6','Un solo nivel'],
    labels:['Lote · 0,74 acres aprox.','Construcción','Habitaciones','Baños','Parqueaderos','Distribución'],
    uses:['Residencia permanente','Casa familiar','Alquileres de corta duración no permitidos'],
    detailsHeading:'Características y condiciones confirmadas',
    fullDetails:[
      ['Distribución','Cinco alcobas y cuatro baños en total, estudio, sala de televisión y espacios sociales en un solo nivel.'],
      ['Cocina y ropas','Cocina de concepto abierto con isla y zona de ropas.'],
      ['Parqueaderos','Capacidad para dos vehículos en parqueadero cubierto y seis vehículos en espacios descubiertos.'],
      ['Año y mejoras','Construida en 2007. Se reportan mejoras posteriores en la cocina, la terraza, los muros exteriores y el parqueadero.'],
      ['Administración y cuotas','Administración actual de $850.000 COP mensuales. Actualmente existen cuotas extraordinarias temporales de aproximadamente $200.000 a $300.000 COP. Estos valores se reconfirman antes de avanzar.'],
      ['Servicios de agua y saneamiento','Agua potable propia de la parcelación, facturada por separado por aproximadamente $45.000 COP mensuales. La casa cuenta con pozo séptico y se reporta certificado de funcionamiento actualizado.'],
      ['Impuesto predial','Valor anual reportado de $3.056.000 COP. El comprador deberá confirmarlo dentro de su debida diligencia.'],
      ['Entrega y alquileres','La propiedad se entrega desocupada y en su estado actual. La parcelación no permite alquileres de corta duración.'],
      ['Opciones de pago parcial','El propietario podría recibir vehículos comerciales o propiedades hasta por el 50 % del valor, previa evaluación. También consideraría una propiedad en Estados Unidos que le sirva de apalancamiento para nuevas inversiones, preferiblemente en Florida. Toda propuesta está sujeta a aceptación expresa del propietario.'],
      ['Condiciones generales','Estrato 5. La propiedad se reporta desocupada y disponible para la venta. La información, los costos y la disponibilidad se reconfirman antes de coordinar una visita.']
    ],
    access:'La Estrella, en el sector general de la Variante a Caldas. La dirección exacta, el nombre de la parcelación y las indicaciones de ingreso se comparten únicamente al coordinar una visita.',
    // Edited galleries (assets/estrella-gallery-v1, -v2) were never uploaded; restore this line once they are.
    // gallery:[ESTRELLA_NEW_PHOTOS[0], ...ESTRELLA_EDITED_PHOTOS.slice(0, 6), ...ESTRELLA_NEW_PHOTOS.slice(1), ...ESTRELLA_EDITED_PHOTOS.slice(6)],
    recorridoHeading:'Conozca la casa en video',
    videos:[{src:'assets/la-estrella/recorrido.mp4', poster:'assets/la-estrella/video-poster.jpg', title:'Casa campestre en La Estrella · $2.250 millones COP'}],
    gallery:ESTRELLA_PHOTOS,
    details:false
  }),
  sabaneta500: () => propertyPage({
  "draft": "DISPONIBLE · REMODELADO",
  "name": "Apartamento remodelado en Sabaneta",
  "storyHeading": "Vista a las montañas y espacios para disfrutar",
  "location": "Sabaneta · Antioquia, Colombia",
  "price": "$500.000.000 COP",
  "usd": "Precio de venta en pesos colombianos.",
  "heroImage": "assets/apartamento-sabaneta-500m/01.webp",
  "heroAlt": "Balcón con dos sillas orientadas hacia la vista de las montañas en Sabaneta",
  "story": "Un balcón para sentarse a disfrutar la vista a las montañas y un apartamento remodelado de 68 m² (732 ft² aprox.) en piso alto. La sala y el comedor se conectan con el balcón, mientras la cocina integral, las dos habitaciones y los dos baños ofrecen una distribución práctica para el día a día. Incluye parqueadero y cuarto útil, dentro de una ciudadela con zonas comunes para descansar, hacer ejercicio y compartir.",
  "facts": [
    "68 m² / 732 ft²",
    "2",
    "2",
    "1",
    "Incluido",
    "Piso alto"
  ],
  "labels": [
    "Área del apartamento",
    "Habitaciones",
    "Baños",
    "Parqueadero",
    "Cuarto útil",
    "Ubicación en el edificio"
  ],
  "recorridoHeading": "Recorra el apartamento y sus zonas comunes",
  "videos": [
    {
      "src": "assets/apartamento-sabaneta-500m/recorrido.mp4",
      "poster": "assets/apartamento-sabaneta-500m/video-poster.jpg",
      "title": "Apartamento en Sabaneta · $500 millones COP"
    }
  ],
  "gallery": [
    {
      "src": "assets/apartamento-sabaneta-500m/01.webp",
      "alt": "Balcón con vista a las montañas · apartamento en Sabaneta",
      "caption": "Balcón con vista a las montañas"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/02.webp",
      "alt": "Sala y comedor con salida al balcón · apartamento en Sabaneta",
      "caption": "Sala y comedor con salida al balcón"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/03.webp",
      "alt": "Comedor · apartamento en Sabaneta",
      "caption": "Comedor"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/04.webp",
      "alt": "Cocina integral y zona de ropas · apartamento en Sabaneta",
      "caption": "Cocina integral y zona de ropas"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/05.webp",
      "alt": "Habitación principal · apartamento en Sabaneta",
      "caption": "Habitación principal"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/06.webp",
      "alt": "Habitación auxiliar · apartamento en Sabaneta",
      "caption": "Habitación auxiliar"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/07.webp",
      "alt": "Baño con división de vidrio · apartamento en Sabaneta",
      "caption": "Baño con división de vidrio"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/08.webp",
      "alt": "Área social · vista hacia el televisor · apartamento en Sabaneta",
      "caption": "Área social · vista hacia el televisor"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/09.webp",
      "alt": "Piscina · zona común · apartamento en Sabaneta",
      "caption": "Piscina · zona común"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/10.webp",
      "alt": "Piscinas y jardines · zonas comunes · apartamento en Sabaneta",
      "caption": "Piscinas y jardines · zonas comunes"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/11.webp",
      "alt": "Juegos infantiles · zona común · apartamento en Sabaneta",
      "caption": "Juegos infantiles · zona común"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/12.webp",
      "alt": "Salón de juegos · zona común · apartamento en Sabaneta",
      "caption": "Salón de juegos · zona común"
    },
    {
      "src": "assets/apartamento-sabaneta-500m/13.webp",
      "alt": "Vista de las zonas comunes de la ciudadela · apartamento en Sabaneta",
      "caption": "Vista de las zonas comunes de la ciudadela"
    }
  ],
  "detailsHeading": "Características del apartamento y la ciudadela",
  "fullDetails": [
    [
      "Distribución",
      "68 m² (732 ft² aprox.), dos habitaciones, dos baños, sala, comedor, cocina integral y zona de ropas."
    ],
    [
      "Balcón y vista",
      "Ubicado en piso alto, con balcón y vista hacia las montañas y el entorno urbano de Sabaneta."
    ],
    [
      "Parqueadero y cuarto útil",
      "El precio de venta incluye un parqueadero y un cuarto útil. La ciudadela cuenta con ascensores y parqueadero de visitantes."
    ],
    [
      "Piscinas, gimnasio y recreación",
      "Piscinas, gimnasio dotado, juegos infantiles, zonas verdes, salón de juegos, salones sociales y zonas de barbecue."
    ],
    [
      "Espacios para distintas actividades",
      "Coworking, sala de cine, salón de yoga, cancha múltiple y zona para mascotas."
    ],
    [
      "Seguridad y acceso",
      "Urbanización cerrada con portería y vigilancia 24/7, circuito cerrado de televisión y acceso pavimentado."
    ],
    [
      "Precio de venta",
      "$500.000.000 COP. Escríbame para conocer las condiciones de entrega, los gastos de administración y coordinar una visita."
    ]
  ],
  "accessHeading": "Un entorno residencial con servicios cercanos",
  "access": "Cerca de Mall Las Vegas, supermercado Euro, Clínica Venancio y la estación La Estrella del Metro. El sector cuenta con rutas de transporte público y cercanía a colegios, iglesias, restaurantes y comercio. La ubicación exacta y las indicaciones de ingreso se comparten al coordinar una visita.",
  "hideUses": true,
  "details": false
}),
  fincaDosCasasGuarne: () => propertyPage({"draft": "DISPONIBLE", "name": "Finca con dos casas independientes en Guarne", "location": "Guarne · Oriente Antioqueño, Colombia", "price": "$870.000.000 COP", "usd": "Precio de venta en pesos colombianos.", "heroImage": "assets/finca-dos-casas-guarne/01.webp", "heroAlt": "Vista aérea de las dos casas con techo de teja, prado y zona verde", "storyHeading": "Dos casas independientes en un solo lote: vive en una y arrienda la otra.", "story": "Una finca tradicional de techos altos y fresca, a 500 m de la autopista Medellín–Bogotá. La casa original tiene cocina, sala grande, una habitación muy amplia, baño y entrada propia. La segunda casa, en L, tiene cocina, sala y 2 habitaciones en el primer piso, y 2 habitaciones más con un balcón de madera tipo chalet en el segundo, con vista panorámica. En la zona baja hay pequeños nacimientos de agua.", "facts": ["2.400 m²", "2 casas", "5 habitaciones", "100 m²", "2 a 5 carros", "500 m"], "labels": ["Área del lote", "Independientes, cada una con su cocina y sala", "En total entre las dos casas", "Galpón para taller o bodega", "Parqueadero", "De la autopista Medellín–Bogotá"], "hideRecorrido": true, "gallery": [{"src": "assets/finca-dos-casas-guarne/01.webp", "alt": "Vista aérea de las dos casas con techo de teja, prado y zona verde", "caption": "Las dos casas desde el aire"}, {"src": "assets/finca-dos-casas-guarne/02.webp", "alt": "Casa blanca con techo de teja, jardín y camino de entrada vistos desde arriba", "caption": "Casa original"}, {"src": "assets/finca-dos-casas-guarne/03.webp", "alt": "Vista aérea de la casa entre árboles y prado", "caption": "La casa y el prado"}, {"src": "assets/finca-dos-casas-guarne/04.webp", "alt": "Casa de dos pisos con balcón de madera tipo chalet", "caption": "Balcón tipo chalet"}, {"src": "assets/finca-dos-casas-guarne/05.webp", "alt": "Balcón con piso de madera, baranda torneada y vista a las montañas", "caption": "Vista desde el balcón"}, {"src": "assets/finca-dos-casas-guarne/06.webp", "alt": "Corredor cubierto con columnas de madera a la entrada de la casa", "caption": "Corredor de entrada"}, {"src": "assets/finca-dos-casas-guarne/07.webp", "alt": "Cocina en madera con barra y bancos altos", "caption": "Cocina"}, {"src": "assets/finca-dos-casas-guarne/08.webp", "alt": "Cocina integral en madera con techo de vigas", "caption": "Cocina y techo alto"}, {"src": "assets/finca-dos-casas-guarne/09.webp", "alt": "Sala con piso nuevo en cerámica y paredes blancas", "caption": "Piso nuevo en cerámica"}, {"src": "assets/finca-dos-casas-guarne/10.webp", "alt": "Habitación con closet en madera y piso de madera", "caption": "Habitación"}, {"src": "assets/finca-dos-casas-guarne/11.webp", "alt": "Habitación con escalera de madera y closets", "caption": "Escalera de madera"}, {"src": "assets/finca-dos-casas-guarne/12.webp", "alt": "Baño con lavamanos de sobreponer y espejo", "caption": "Baño"}, {"src": "assets/finca-dos-casas-guarne/13.webp", "alt": "Zona verde con mesa de madera entre árboles", "caption": "Zona baja"}, {"src": "assets/finca-dos-casas-guarne/14.webp", "alt": "Prado con árbol grande y mesas de madera", "caption": "Zona verde"}, {"src": "assets/finca-dos-casas-guarne/15.webp", "alt": "Zona baja del lote con prado y árboles", "caption": "Zona de los nacimientos"}, {"src": "assets/finca-dos-casas-guarne/16.webp", "alt": "Camino empedrado con setos a la entrada", "caption": "Camino de entrada"}, {"src": "assets/finca-dos-casas-guarne/17.webp", "alt": "Vista aérea del galpón con techo verde y la casa", "caption": "Galpón de 100 m²"}], "detailsHeading": "Características de la finca", "fullDetails": [["Área", "Lote de 2.400 m² y unos 110 m² construidos en las dos casas, según el propietario."], ["Casa 1", "Cocina, sala grande, 1 habitación muy amplia, baño interior y entrada propia."], ["Casa 2 (en L)", "Primer piso: cocina, sala y 2 habitaciones. Segundo piso: 2 habitaciones y balcón de madera tipo chalet con vista panorámica."], ["Exteriores", "Galpón de 100 m², zona verde, camino empedrado y parqueadero para 2 carros cómodos, hasta 5 usando el frente."], ["Agua y servicios", "Acueducto veredal, pequeños nacimientos de agua en la zona baja y energía estrato 2. Hoy los servicios son compartidos entre las dos casas; poner contadores separados es una mejora sencilla."], ["Acceso", "Vía en placa huella con alumbrado público hasta la casa. Unos 18 minutos al Oriente por el túnel. Zona tranquila."], ["Precio", "$870.000.000 COP."], ["Condiciones generales", "Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar."]], "accessHeading": "Guarne, Oriente Antioqueño", "access": "Las visitas en el Oriente las hacemos los martes y miércoles con mi papá, Nicolás Jaramillo. La ubicación exacta se comparte al agendar la visita.", "hideUses": true, "details": false}),
  casaUnNivelEnvigado: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Casa de un solo nivel en Envigado',
    location:'Envigado · Antioquia, Colombia',
    price:'$850.000.000 COP',
    usd:'Precio de venta en pesos colombianos, negociable.',
    heroImage:'assets/casa-un-nivel-envigado/01.webp',
    heroAlt:'Zona social de la casa en un solo nivel, con pared enchapada y vista hasta la cocina',
    storyHeading:'Una casa sin escaleras, con todo en el mismo piso.',
    story:'Sala, comedor, cocina, estudio, habitaciones y patio están en un solo nivel de 153 m², a unas 6 cuadras del Parque de Envigado. Dos claraboyas llevan luz natural al centro de la casa. Es un primer piso, con vecinos arriba.',
    facts:['153 m²','3 habitaciones','2 baños','1 parqueadero','Un nivel','6 cuadras'],
    labels:['Área construida','Con posibilidad de ampliar a 4 o 5','En el mismo nivel','Cubierto','Sin escaleras adentro','Del Parque de Envigado, aprox.'],
    hideRecorrido:true,
    gallery:[{src:'assets/casa-un-nivel-envigado/01.webp', alt:'Zona social de la casa en un solo nivel, con pared enchapada y vista hasta la cocina', caption:'Todo en un solo nivel'},{src:'assets/casa-un-nivel-envigado/02.webp', alt:'Sala amplia con claraboya y pared enchapada', caption:'Sala con claraboya'},{src:'assets/casa-un-nivel-envigado/03.webp', alt:'Sala con muebles clásicos y biblioteca en madera', caption:'Sala'},{src:'assets/casa-un-nivel-envigado/04.webp', alt:'Comedor con barra y arcos hacia la cocina', caption:'Comedor y barra'},{src:'assets/casa-un-nivel-envigado/05.webp', alt:'Cocina integral con salida al patio', caption:'Cocina y patio'},{src:'assets/casa-un-nivel-envigado/06.webp', alt:'Cocina integral en madera con estufa a gas y mesón en granito', caption:'Cocina integral'},{src:'assets/casa-un-nivel-envigado/07.webp', alt:'Estudio con biblioteca en madera y claraboya', caption:'Estudio'},{src:'assets/casa-un-nivel-envigado/08.webp', alt:'Habitación con clóset en madera de pared a pared', caption:'Habitación'},{src:'assets/casa-un-nivel-envigado/09.webp', alt:'Baño con mueble en madera y ducha en vidrio', caption:'Baño'},{src:'assets/casa-un-nivel-envigado/10.webp', alt:'Espacio de entrada con portón y arcos', caption:'Entrada'}],
    detailsHeading:'Características de la casa',
    fullDetails:[
      ['Distribución','153 m² en un solo nivel: sala, comedor, cocina integral, estudio, 3 habitaciones, 2 baños, zona de ropas, despensa y patio.'],
      ['Primer piso','La casa ocupa el primer piso. Los pisos de arriba son propiedades independientes, con otros vecinos.'],
      ['Parqueadero','Un parqueadero cubierto, con matrícula propia, según la información recibida.'],
      ['Costos','Estrato 4. No paga cuota de administración, según la información recibida.'],
      ['Antigüedad','Entre 9 y 15 años.'],
      ['Entorno','Cerca del parque, colegios, tiendas de barrio y transporte público, con acceso pavimentado.'],
      ['Precio','$850.000.000 COP, negociable según la forma de pago. No se recibe permuta.'],
      ['Condiciones generales','Información suministrada por el agente que representa la propiedad. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'Envigado, Antioquia',
    access:'Las visitas en Envigado las hacemos los sábados, con cita previa. La ubicación exacta se comparte al agendar la visita.',
    hideUses:true,
    details:false
  }),
  fincaUnNivelRionegro: () => propertyPage({draft:'DISPONIBLE',name:"Finca nueva de un solo nivel en Rionegro",location:'Rionegro, zona de Llanogrande · Oriente Antioqueño, Colombia',price:"$1.700.000.000 COP",usd:'Precio de venta en pesos colombianos.',heroImage:"assets/finca-un-nivel-rionegro/01.webp?v=2",heroAlt:"Casa de un nivel con dos decks sobre una ladera verde",storyHeading:"Toda la casa en un solo nivel, abierta al verde de Rionegro.",story:"Una casa nueva de 200 m² en un lote de 1.800 m². Techos altos en madera, ventanales de piso a techo y decks para tomarse el café mirando los árboles. Cada una de las 3 habitaciones tiene su propio baño, y hay un estudio aparte para trabajar desde la casa.",facts:["1.800 m²","200 m²","3 habitaciones","4 baños","Estudio","Un nivel"],labels:["Área del lote","Casa nueva","Cada una con su propio baño","Uno es para visitas","Independiente de las habitaciones","Toda la casa en el mismo piso"],hideRecorrido:true,gallery:[{"src": "assets/finca-un-nivel-rionegro/01.webp?v=2", "alt": "Casa de un nivel con dos decks sobre una ladera verde", "caption": "La casa y sus decks"}, {"src": "assets/finca-un-nivel-rionegro/02.webp?v=2", "alt": "Cocina abierta con isla y techo de madera a la vista", "caption": "Cocina y zona social"}, {"src": "assets/finca-un-nivel-rionegro/03.webp?v=2", "alt": "Entrada de la casa con puerta de madera, ventana redonda y deck", "caption": "La entrada y el deck"}, {"src": "assets/finca-un-nivel-rionegro/04.webp?v=2", "alt": "Fachada iluminada al atardecer", "caption": "Atardecer"}, {"src": "assets/finca-un-nivel-rionegro/05.webp?v=2", "alt": "Deck de madera con baranda de vidrio y vista verde", "caption": "Deck con vista verde"}, {"src": "assets/finca-un-nivel-rionegro/06.webp?v=2", "alt": "Habitación con ventanal de piso a techo y salida al deck", "caption": "Habitación con salida al deck"}, {"src": "assets/finca-un-nivel-rionegro/07.webp?v=2", "alt": "Vestier con repisas de madera, iluminación y claraboya", "caption": "Vestier"}, {"src": "assets/finca-un-nivel-rionegro/09.webp?v=2", "alt": "Deck de la zona social entre los árboles", "caption": "Deck de la zona social"}],detailsHeading:'Características de la finca',fullDetails:[["Área", "Lote de 1.800 m². Casa de 200 m² construidos en un solo nivel."], ["La casa", "3 habitaciones, cada una con su propio baño, un baño adicional para visitas y un estudio independiente."], ["Zona social", "Sala y comedor con salida al deck, cocina integral con isla, techos altos en madera y jardín interior."], ["Zonas de servicio", "Zona de ropas amplia y cuarto útil."], ["Agua", "Agua propia, según la información recibida."], ["Acceso", "Es una finca independiente, no está en unidad cerrada. La portada se comparte con una finca vecina y no se paga cuota."], ["Precio", "$1.700.000.000 COP."], ["Condiciones generales", "Casa nueva: el estado final de los acabados se revisa en la visita. Información suministrada por el propietario o su representante. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar."]],accessHeading:'Rionegro, Oriente Antioqueño',access:"Las visitas en el Oriente las hacemos los martes y miércoles con mi papá, Nicolás Jaramillo. La ubicación exacta se comparte al agendar la visita.",hideUses:true,details:false}),
  fincaVista360SanVicente: () => propertyPage({draft:'DISPONIBLE',name:"Finca con vista de 360° en San Vicente Ferrer",location:'San Vicente Ferrer · Oriente Antioqueño, Colombia',price:"$787.500.000 COP",usd:'Precio de venta en pesos colombianos. Pago de contado.',heroImage:"assets/finca-vista-360-san-vicente/01.webp",heroAlt:"Casa de un piso con techo de teja en lo alto, con montañas al fondo",storyHeading:"Una casa de un solo piso en la cima de una colina, con montañas por los cuatro lados.",story:"Una finca de 4.000 m² en San Vicente Ferrer. La casa es de 220 m², tiene unos 3 años de construida, techo de teja de barro, vigas de madera y corredores para sentarse a ver el atardecer. Adentro, la sala, el comedor y la cocina comparten un solo espacio amplio y luminoso.",facts:["4.000 m²", "220 m²", "2 alcobas", "2 baños", "360°", "10 carros"],labels:["Área del lote · unos 3.000 m² planos", "Casa de un solo piso, sin escaleras", "La principal con vestier", "Con ducha en vidrio", "Vista a las montañas del Oriente", "Parqueadero, capacidad aproximada"],recorridoHeading:'Recorra la finca en video',videos:[{src:'assets/finca-vista-360-san-vicente/recorrido.mp4',poster:'assets/finca-vista-360-san-vicente/video-poster.jpg',title:'Finca con vista de 360° en San Vicente Ferrer'}],gallery:[{"src": "assets/finca-vista-360-san-vicente/01.webp", "alt": "Casa de un piso con techo de teja en lo alto, con montañas al fondo", "caption": "La casa y la vista"}, {"src": "assets/finca-vista-360-san-vicente/02.webp", "alt": "Casa amarilla de un piso con prado y árboles altos", "caption": "La casa desde el prado"}, {"src": "assets/finca-vista-360-san-vicente/03.webp", "alt": "Corredor con piso en damero, vigas de madera y vista a las montañas", "caption": "Corredor"}, {"src": "assets/finca-vista-360-san-vicente/04.webp", "alt": "Atardecer rosado sobre las montañas desde el prado", "caption": "Atardecer desde el lote"}, {"src": "assets/finca-vista-360-san-vicente/05.webp", "alt": "Sala, comedor y cocina abierta con vigas de madera", "caption": "Sala y comedor"}, {"src": "assets/finca-vista-360-san-vicente/06.webp", "alt": "Cocina integral en madera con mesón claro", "caption": "Cocina"}, {"src": "assets/finca-vista-360-san-vicente/07.webp", "alt": "Alcoba con cama doble, ventana y techo con vigas", "caption": "Alcoba principal"}, {"src": "assets/finca-vista-360-san-vicente/08.webp", "alt": "Alcoba con cama sencilla y ventana amplia", "caption": "Segunda alcoba"}, {"src": "assets/finca-vista-360-san-vicente/09.webp", "alt": "Baño con ducha en vidrio y lavamanos de sobreponer", "caption": "Baño"}, {"src": "assets/finca-vista-360-san-vicente/10.webp", "alt": "Costado de la casa con corredor, hamaca y seto", "caption": "Costado de la casa"}, {"src": "assets/finca-vista-360-san-vicente/11.webp", "alt": "Techo de teja de barro y montañas al fondo", "caption": "Techo de teja y montañas"}],detailsHeading:'Características de la finca',fullDetails:[["Área", "Lote de 4.000 m², unos 3.000 m² planos. Casa de 220 m² en un solo piso, según el propietario."], ["La casa", "Un solo piso, unos 3 años de construida, 2 alcobas (la principal con vestier), 2 baños, sala, comedor, cocina integral abierta y corredores."], ["Servicios", "Acueducto veredal, energía, internet de fibra óptica y pozo séptico."], ["Qué incluye", "Muebles de sala, nevera y otros enseres. El detalle se confirma con el propietario."], ["Exteriores", "Portón de entrada, parqueadero en gravilla para unos 10 carros y prado alrededor de la casa."], ["Ubicación", "San Vicente Ferrer, a unos 10 minutos del parque principal y a unos 55 del aeropuerto José María Córdova, según Google Maps."], ["Precio", "$787.500.000 COP, de contado."], ["Condiciones generales", "Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar."]],accessHeading:'San Vicente Ferrer, Oriente Antioqueño',access:"Las visitas en el Oriente las hacemos los martes y miércoles con mi papá, Nicolás Jaramillo. La ubicación exacta se comparte al agendar la visita.",hideUses:true,details:false}),
  fincaSantaElena: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Finca en Santa Elena',
    location:'Santa Elena, Medellín · Antioquia, Colombia',
    price:'$3.000.000.000 COP',
    usd:'Precio de toda la propiedad en pesos colombianos. La casa de 120 m², que tiene escritura propia, también se vende sola por $700.000.000 COP.',
    heroImage:'assets/finca-santa-elena/01.webp',
    heroAlt:'Escalera metálica entre el bosque, con plantas de plátano y árboles altos',
    storyHeading:'Cuatro casas independientes entre el bosque de Santa Elena.',
    story:'Una propiedad de unos 5.000 m² en Santa Elena, Medellín, con cuatro casas independientes. Cada casa tiene su propia entrada y su terreno cercado. Hay nacimiento de agua, un pequeño bosque, kiosco con asador y parqueadero para cada casa con tomas de 110 V y 220 V. Las casas están actualmente arrendadas. Fotos reales: casas habitadas y arrendadas.',
    facts:['5.000 m²','4 casas','Nacimiento','Kiosco','Parqueadero','Arrendadas'],
    labels:['Área aproximada de toda la propiedad','Independientes, cada una con su entrada y su terreno','De agua, con un pequeño bosque','Con asador','Para cada casa, con tomas de 110 V y 220 V','Casas actualmente arrendadas'],
    hideRecorrido:true,
    gallery:[
      {src:'assets/finca-santa-elena/01.webp', alt:'Escalera metálica entre el bosque, con plantas de plátano y árboles altos', caption:'Escalera entre el bosque'},
      {src:'assets/finca-santa-elena/02.webp', alt:'Dos casas con fachada amarilla y entradas independientes, con escalas en piedra', caption:'Entradas independientes'},
      {src:'assets/finca-santa-elena/04.webp', alt:'Jardín con farol, gravilla y bosque en la ladera', caption:'Jardín y bosque'},
      {src:'assets/finca-santa-elena/05.webp', alt:'Vía interna en placa huella con baranda y árboles', caption:'Vía de acceso interna'},
      {src:'assets/finca-santa-elena/06.webp', alt:'Chimenea blanca con leña y mueble de madera', caption:'Chimenea'},
      {src:'assets/finca-santa-elena/07.webp', alt:'Ventanal grande con vista a la zona verde', caption:'Ventanal hacia el verde'},
      {src:'assets/finca-santa-elena/08.webp', alt:'Sala con sofá gris y acuario', caption:'Sala'},
      {src:'assets/finca-santa-elena/09.webp', alt:'Jacuzzi enchapado en mosaico azul con ducha', caption:'Jacuzzi'}
    ],
    detailsHeading:'Características de la propiedad',
    fullDetails:[
      ['Área','Unos 5.000 m² en total. Cada casa tiene su entrada independiente y su terreno cercado.'],
      ['Casa de 120 m²','Dos niveles. Primer nivel: parqueadero para 2 carros, cocina, baños y zona social. Segundo nivel: 2 alcobas, 2 baños y sala comedor. Lote de unos 600 m² y escritura propia: también se vende sola por $700.000.000 COP.'],
      ['Casa principal','150 m² más 3 cuartos útiles: 4 alcobas con clóset, sala comedor, cocina, zona de ropas, 2 chimeneas, jacuzzi para 7 personas y un corredor amplio.'],
      ['Casa de 75 m² con chimenea','3 alcobas, 2 baños, sala comedor y chimenea. Escalas a su propio terreno de unos 500 m².'],
      ['Casa de 75 m²','3 alcobas, 2 baños, cocina y sala comedor. Escalas a su propio terreno de unos 500 m².'],
      ['Zonas comunes','Kiosco con asador, nacimiento de agua y pequeño bosque. Parqueadero para cada casa con tomas de 110 V y de 220 V (la de 220 V sirve para cargar un carro eléctrico) y llave de agua. Portón eléctrico con control desde el celular.'],
      ['Servicios','Agua, energía e internet.'],
      ['Entorno','Supermercado a la salida, D1 a unos 600 m y bus en la puerta en la mañana y en la tarde. Vía pavimentada y luego unos 600 m de placa huella nueva.'],
      ['Renta actual','Propiedad que ya produce renta: hoy están arrendadas la casa principal y las dos casas de 75 m² (3 de las 4 casas). El techo del parqueadero está en construcción.'],
      ['Precio','$3.000.000.000 COP por toda la propiedad. El propietario estudia permuta por una propiedad en Medellín o muy cerca.'],
      ['Condiciones generales','Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'Santa Elena, Medellín',
    access:'Las visitas son con cita previa, con mi papá, Nicolás Jaramillo. Como las casas están habitadas, confirmo la hora con el propietario antes de agendar. La ubicación exacta se comparte al agendar la visita.',
    hideUses:true,
    details:false
  }),
  fincaSanVicente: () => propertyPage({
    draft:'DISPONIBLE · NEGOCIABLE',
    name:'Finca de 2 hectáreas entre Guarne y San Vicente',
    location:'San Vicente Ferrer, en el límite con Guarne · Oriente Antioqueño, Colombia',
    price:'$2.200.000.000 COP · negociable',
    usd:'Precio de venta en pesos colombianos. El propietario escucha propuestas.',
    heroImage:'assets/finca-san-vicente/08.webp',
    heroAlt:'Vista aérea de la casa de dos pisos con corredor, jardín y cultivos alrededor',
    storyHeading:'Casi dos hectáreas en el Oriente, con casa de dos pisos y tierra para cultivar.',
    story:'Una finca de 19.663 m² en San Vicente Ferrer, en el límite con Guarne, al borde de la carretera. La casa campestre tiene dos pisos y más de 300 m², está encerrada en malla y rodeada de jardín. El lote es amplio y está adecuado para cultivos, con galpones y trojas. Espacio para vivir, recibir a toda la familia y trabajar la tierra, con salida hacia Guarne, Girardota, Barbosa y San Vicente.',
    facts:['19.663 m²','+300 m²','4 + 1','3 baños','Salón social','Vía'],
    labels:['Área del lote · casi 2 hectáreas','Casa campestre de dos pisos','Alcobas + cuarto de servicio','Dos en el primer piso, uno en el segundo','Grande, con 2 balcones en el segundo piso','Al borde de la carretera'],
    hideRecorrido:true,
    gallery:[
      {src:'assets/finca-san-vicente/08.webp', alt:'Vista aérea de la casa de dos pisos con techo de teja y jardín', caption:'La casa desde el aire'},
      {src:'assets/finca-san-vicente/01.webp', alt:'Fachada de la casa campestre con corredor, materas y prado', caption:'Fachada y corredor'},
      {src:'assets/finca-san-vicente/03.webp', alt:'Prado amplio con árboles y palma frente a la casa', caption:'Jardín y entrada'},
      {src:'assets/finca-san-vicente/07.webp', alt:'Salón social con techo de madera y mesa de billar', caption:'Salón social'},
      {src:'assets/finca-san-vicente/06.webp', alt:'Mesa de billar y comedor junto a ventanas con vista verde', caption:'Billar y comedor'},
      {src:'assets/finca-san-vicente/04.webp', alt:'Alcoba con cama doble y ventanas con postigos de madera', caption:'Alcoba'},
      {src:'assets/finca-san-vicente/05.webp', alt:'Alcoba con techo de madera, dos camas y mecedora', caption:'Alcoba con techo en madera'},
      {src:'assets/finca-san-vicente/02.webp', alt:'Baño con lavamanos de sobreponer y ducha con división', caption:'Baño'},
      {src:'assets/finca-san-vicente/09.webp', alt:'Vista aérea del lote con cultivos, árboles y la vía al lado', caption:'El lote y la vía'}
    ],
    detailsHeading:'Características de la finca',
    fullDetails:[
      ['Área','Lote de 19.663 m², casi 2 hectáreas. Casa de más de 300 m² construidos.'],
      ['Primer piso','Cocina tradicional, 2 alcobas, 2 baños, cuarto de servicio o cuarto útil, y sala comedor.'],
      ['Segundo piso','Salón social grande, 2 alcobas, 1 baño y 2 balcones.'],
      ['Exteriores','Casa encerrada en malla, jardín amplio, lote adecuado para cultivos, galpones, trojas y parqueadero para 2 carros.'],
      ['Ubicación','San Vicente Ferrer, en el límite con Guarne, al borde de la carretera, con salida hacia Guarne, Girardota, Barbosa y San Vicente.'],
      ['Precio','$2.200.000.000 COP, negociable. El propietario escucha propuestas de compradores e inversionistas.'],
      ['Condiciones generales','Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'Oriente Antioqueño, entre Guarne y San Vicente',
    access:'Zona rural de San Vicente Ferrer, en el límite con Guarne. Las visitas en el Oriente las hacemos los martes y miércoles con mi papá, Nicolás Jaramillo. La ubicación exacta se comparte al agendar la visita.',
    hideUses:true,
    details:false
  }),
  loteDoradal: () => propertyPage({
    draft:'DISPONIBLE · NEGOCIABLE',
    name:'Lote de 2 hectáreas en Doradal',
    location:'Doradal (Puerto Triunfo) · Antioquia, Colombia',
    price:'$1.007.500.000 COP · negociable',
    usd:'Precio de venta en pesos colombianos, unos $50.000 por m² (≈ USD 240.000 como referencia). El propietario estudia permuta por casa o lote cerca de Medellín.',
    heroImage:'assets/lote-doradal/01.webp',
    heroAlt:'Potrero verde con árboles grandes y cerca en el lindero · lote en Doradal',
    storyHeading:'Dos hectáreas de tierra caliente, a 10 minutos de Hacienda Nápoles.',
    story:'Un lote de 20.150 m² en Doradal, Antioquia, a unos 5 minutos de la autopista Medellín–Bogotá y 8 minutos del pueblo. Es potrero, cercado en todos sus linderos y con árboles grandes que dan sombra. Tiene acueducto, pozo séptico y la energía a menos de 100 metros, y se llega en cualquier carro todo el año. Ideal para una casa de descanso en clima cálido o una inversión de largo plazo.',
    facts:['20.150 m²','2 ha','5 min','10 min','Cercado','Acueducto'],
    labels:['Área del lote · unos 5 acres','Dos hectáreas','A la autopista Medellín–Bogotá','A la entrada de Hacienda Nápoles','En todos los linderos','Pozo séptico · energía a menos de 100 m'],
    recorridoHeading:'Camine el lote',
    videos:[{src:'assets/lote-doradal/recorrido.mp4', poster:'assets/lote-doradal/video-poster.jpg', title:'Lote de 2 hectáreas en Doradal · $1.007 millones COP'}],
    gallery:[
      {src:'assets/lote-doradal/01.webp', alt:'Potrero verde con árboles grandes y cerca de madera en el lindero', caption:'Lindero con árboles y cerca'},
      {src:'assets/lote-doradal/02.webp', alt:'Árboles altos al borde del potrero en Doradal', caption:'Árboles grandes en el lindero'},
      {src:'assets/lote-doradal/03.webp', alt:'Árbol grande que da sombra sobre el pasto del lote', caption:'Sombra natural'},
      {src:'assets/lote-doradal/04.webp', alt:'Potrero verde con árbol grande y lomas suaves al fondo', caption:'Potrero y lomas suaves'},
      {src:'assets/lote-doradal/05.webp', alt:'Pasto verde y bosque al fondo bajo cielo nublado · Doradal', caption:'Vista hacia el bosque'},
      {src:'assets/lote-doradal/06.webp', alt:'Hilera de árboles en el borde del lote en Doradal', caption:'Hilera de árboles'}
    ],
    detailsHeading:'Características del lote',
    fullDetails:[
      ['Área','20.150 m², unas 2 hectáreas (cerca de 5 acres).'],
      ['Terreno','Potrero. Según el propietario, terreno plano, sin riesgo de inundación.'],
      ['Linderos','Cercado en todos sus linderos, con árboles grandes a lo largo del lindero.'],
      ['Servicios','Acueducto, pozo séptico y señal de celular. La energía está a menos de 100 metros.'],
      ['Acceso','Se entra en cualquier carro todo el año.'],
      ['Distancias','Unos 5 minutos a la autopista Medellín–Bogotá, 8 minutos al pueblo de Doradal y 10 minutos a la entrada de Hacienda Nápoles.'],
      ['Documentos','Según el propietario, tiene escritura y matrícula, sin gravámenes, y el predial está al día.'],
      ['Precio','$1.007.500.000 COP, negociable. Se vende el lote completo. El propietario estudia permuta por casa o lote cerca de Medellín.'],
      ['Condiciones generales','Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'Doradal, Magdalena Medio antioqueño',
    access:'Zona rural de Doradal (Puerto Triunfo), cerca de la autopista Medellín–Bogotá y de Hacienda Nápoles. La ubicación exacta se comparte al agendar la visita.',
    hideUses:true,
    details:false
  }),
  lotePenolEmbalse: () => propertyPage({
    draft:'DISPONIBLE · NEGOCIABLE',
    name:'Lote con vista al embalse en El Peñol',
    location:'El Peñol · Oriente Antioqueño, Colombia',
    price:'$1.700.000.000 COP · negociable',
    usd:'Precio de venta en pesos colombianos (≈ USD 400.000 como referencia).',
    heroImage:'assets/lote-penol-embalse/01.webp',
    heroAlt:'Vista panorámica al embalse desde el lote en El Peñol',
    storyHeading:'Más de una hectárea frente al embalse.',
    story:'Un lote de 10.168 m² en El Peñol con una vista abierta de 180 grados sobre el embalse y acceso propio al agua. Tiene vía en placa huella hasta el lote y está desocupado, listo para vender, en una de las zonas más buscadas del Oriente Antioqueño. Ideal para una casa de descanso o una inversión de largo plazo.',
    facts:['10.168 m² / 109.448 ft²','Más de 1 ha','180°','Propio','Placa huella','Desocupado'],
    labels:['Área del lote · 2,5 acres aprox.','Una hectárea larga','Vista panorámica al embalse','Acceso al embalse','Vía hasta el lote','Listo para vender'],
    recorridoHeading:'Mira el lote y el embalse',
    videos:[{src:'assets/lote-penol-embalse/recorrido.mp4', poster:'assets/lote-penol-embalse/video-poster.jpg', title:'Lote con vista al embalse en El Peñol · $1.700 millones COP'}],
    gallery:[
      {src:'assets/lote-penol-embalse/01.webp', alt:'Vista al embalse desde el lote, con guaduales y montañas · El Peñol', caption:'Vista al embalse'},
      {src:'assets/lote-penol-embalse/02.webp', alt:'Vista aérea de la ladera y el embalse · lote en El Peñol', caption:'Vista aérea de la ladera y el embalse'}
    ],
    detailsHeading:'Características del lote',
    fullDetails:[
      ['Área','10.168 m² (más de una hectárea, unos 2,5 acres).'],
      ['Vista','Vista panorámica de 180 grados sobre el embalse.'],
      ['Acceso al embalse','Según la propietaria, el lote tiene acceso propio al embalse; no es por un camino de servidumbre.'],
      ['Vía','Vía en placa huella hasta el lote.'],
      ['Topografía','Según la propietaria, la parte de arriba y la parte de abajo del lote son semiplanas, y la parte central es algo inclinada.'],
      ['Estado','Lote desocupado, listo para vender.'],
      ['Precio','$1.700.000.000 COP, negociable.'],
      ['Condiciones generales','Información suministrada por la propietaria. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'El Peñol, Oriente Antioqueño',
    access:'Zona rural de El Peñol, en el Oriente Antioqueño, sobre el embalse. La ubicación exacta se comparte al agendar la visita.',
    hideUses:true,
    details:false
  }),
  fincaGuatape: () => propertyPage({
    draft:'DISPONIBLE · AMOBLADA',
    name:'Finca con vista a la Piedra en Guatapé',
    location:'Guatapé · Oriente Antioqueño, Colombia',
    price:'$2.400.000.000 COP',
    usd:'Precio en pesos colombianos por los dos lotes (≈ USD 725.000 como referencia). La casa con su lote también se vende por separado en $2.000.000.000 COP. El propietario estudia permutas por una finca o lote bien ubicado en el Oriente Antioqueño.',
    heroImage:'assets/finca-guatape/01.webp',
    heroAlt:'Deck de la finca con vista a la represa de Guatapé y las montañas',
    storyHeading:'Desde lo alto, toda la represa y la Piedra.',
    story:'Una casa nueva de 3 años en la parte alta de Guatapé, con vista de 360° a la represa y a la Piedra del Peñol. Cuatro habitaciones, cada una con su baño, sala con chimenea y cocina abierta con paredes de vidrio hacia un deck enorme con jacuzzi. Al lado, un segundo lote plano con casa de mayordomo y entrada propia. Son dos lotes con escritura independiente, más de 8.000 m² en total, y se vende amoblada. Los clubes náuticos de la represa están a pocos minutos.',
    facts:['Más de 8.000 m²','210 m²','4','4','Amoblada','Represa y Piedra'],
    labels:['Dos lotes · 2 escrituras','Casa · 3 años de construida','Habitaciones','Baños (uno por habitación)','Se entrega con muebles','Vista de 360°'],
    hideRecorrido:true,
    gallery:[
      {src:'assets/finca-guatape/01.webp', alt:'Deck en madera con baranda y vista a la represa de Guatapé', caption:'El deck y la vista a la represa'},
      {src:'assets/finca-guatape/02.webp', alt:'Sala con chimenea y paredes de vidrio hacia el deck · finca en Guatapé', caption:'Sala con chimenea'},
      {src:'assets/finca-guatape/03.webp', alt:'Jacuzzi en el deck con la Piedra del Peñol al fondo', caption:'Jacuzzi frente a la Piedra'},
      {src:'assets/finca-guatape/04.webp', alt:'Cocina abierta con isla y vista a las montañas · finca en Guatapé', caption:'Cocina abierta con isla'},
      {src:'assets/finca-guatape/05.webp', alt:'Habitación principal con pared en ladrillo y ventanal · finca en Guatapé', caption:'Habitación principal'},
      {src:'assets/finca-guatape/08.webp', alt:'Habitación con dos camas y ventana · finca en Guatapé', caption:'Segunda habitación'},
      {src:'assets/finca-guatape/09.webp', alt:'Habitación con dos camas y vista verde · finca en Guatapé', caption:'Tercera habitación'},
      {src:'assets/finca-guatape/10.webp', alt:'Deck con asoleadoras y vista a las montañas de Guatapé', caption:'Deck con asoleadoras'},
      {src:'assets/finca-guatape/11.webp', alt:'Casa y jardín de la finca en Guatapé', caption:'La casa y el jardín'},
      {src:'assets/finca-guatape/12.webp', alt:'Vista de la represa de Guatapé desde la finca', caption:'La represa desde la finca'}
    ],
    detailsHeading:'Características de la finca',
    fullDetails:[
      ['Dos lotes, dos escrituras','Lote con la casa de 4.648 m² y lote plano de 3.355 m² al lado, cada uno con escritura y entrada independiente. Total: más de 8.000 m².'],
      ['La casa','Casa de 210 m² y 3 años de construida: cuatro habitaciones, cada una con su baño, sala con chimenea, comedor y cocina abierta con isla, con paredes de vidrio hacia el deck.'],
      ['Deck y jacuzzi','Deck enorme en madera con jacuzzi y vista a la represa y a la Piedra del Peñol.'],
      ['Lote plano','Lote plano explanado con casa de mayordomo, con acceso propio por otra vía.'],
      ['Se vende amoblada','Se entrega con sus muebles, salvo algunos objetos familiares que el propietario conserva.'],
      ['Mayordomo','Hay mayordomo en la finca las 24 horas, que la cuida y la muestra en las visitas.'],
      ['Servicios','Acueducto veredal, energía, internet por fibra, señal de celular y pozo séptico. Vía pavimentada hasta la entrada.'],
      ['Precio y formas de pago','Los dos lotes: $2.400.000.000 COP. Solo la casa con su lote: $2.000.000.000 COP. Lote plano solo: $400.000.000 COP. El propietario estudia permutas por una finca o lote en el Oriente Antioqueño (Llanogrande, La Ceja, El Retiro), con diferencia en dinero. Lancha opcional, aparte.'],
      ['Condiciones generales','El propietario reporta que no hay gravámenes y que el predial está al día. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'Guatapé, Oriente Antioqueño',
    access:'Zona rural de Guatapé, a unos 45 minutos de la autopista Medellín–Bogotá y del Aeropuerto JMC, con vía pavimentada hasta la entrada. La ubicación exacta y las indicaciones de ingreso se comparten al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  fincaPenol: () => propertyPage({
    draft:'DISPONIBLE · AMOBLADA',
    name:'Finca con vista a la Piedra del Peñol',
    location:'El Peñol · Oriente Antioqueño, Colombia',
    price:'$980.000.000 COP',
    usd:'Precio de venta en pesos colombianos (≈ USD 296.000 como referencia). La propietaria acepta el pago en dólares en Estados Unidos o una casa en Envigado como parte del pago.',
    heroImage:'assets/finca-penol/01.webp',
    heroAlt:'Casa de la finca en ladrillo y piedra con vista a las montañas de El Peñol',
    storyHeading:'Despierta frente a la Piedra del Peñol.',
    story:'Una finca de 3.750 m² con casa de 120 m² de apenas un año de construida, que se entrega amoblada. Tres habitaciones, dos baños, cocina abierta con isla y una carpintería en roble macizo que se repite en puertas, ventanas y camas. Desde el corredor y la terraza en la cubierta se ve la Piedra del Peñol y el paisaje del Oriente Antioqueño. Incluye establo para caballos, gallinero y huerta, para vivir el campo de verdad sin renunciar a los buenos acabados.',
    facts:['3.750 m² / 40.365 ft²','120 m² / 1.292 ft²','3','2','Amoblada','Piedra del Peñol'],
    labels:['Lote · 0,93 acres aprox.','Casa · 1 año de construida','Habitaciones','Baños','Se entrega con muebles','Vista'],
    recorridoHeading:'Recorre la finca',
    videos:[{src:'assets/finca-penol/recorrido.mp4', poster:'assets/finca-penol/video-poster.jpg', title:'Finca con vista a la Piedra del Peñol · $980 millones COP'}],
    gallery:[
      {src:'assets/finca-penol/01.webp', alt:'Casa en ladrillo y piedra con corredor y vista a las montañas · finca en El Peñol', caption:'La casa y su corredor con vista'},
      {src:'assets/finca-penol/02.webp', alt:'Fachada principal con parqueadero cubierto y patio en gravilla · finca en El Peñol', caption:'Fachada y parqueadero cubierto'},
      {src:'assets/finca-penol/03.webp', alt:'Terraza en la cubierta con vista al paisaje de El Peñol', caption:'Terraza en la cubierta'},
      {src:'assets/finca-penol/04.webp', alt:'Sala con muebles blancos y puerta en roble hacia el exterior · finca en El Peñol', caption:'Sala'},
      {src:'assets/finca-penol/05.webp', alt:'Sala con televisor, comedor y cocina al fondo · finca en El Peñol', caption:'Sala, comedor y cocina'},
      {src:'assets/finca-penol/06.webp', alt:'Zona social abierta con comedor y ventanas en roble · finca en El Peñol', caption:'Zona social abierta'},
      {src:'assets/finca-penol/07.webp', alt:'Cocina abierta con isla y lámparas colgantes · finca en El Peñol', caption:'Cocina abierta con isla'},
      {src:'assets/finca-penol/08.webp', alt:'Habitación con cama en roble y techo en madera · finca en El Peñol', caption:'Habitación con cama en roble'}
    ],
    detailsHeading:'Características de la finca',
    fullDetails:[
      ['Lote y casa','Lote de 3.750 m² (0,93 acres aprox.) con casa de 120 m² (1.292 ft² aprox.) de un año de construida: tres habitaciones, dos baños, sala, comedor y cocina abierta con isla.'],
      ['Acabados','Carpintería en roble macizo en puertas, ventanas y camas, pisos en porcelanato y acabados de alta gama.'],
      ['Se entrega amoblada','La finca se vende con sus muebles, lista para habitar o disfrutar como casa de descanso.'],
      ['Corredor y terraza','Corredor con baranda y vista a la Piedra del Peñol, y terraza en la cubierta con puntos de agua, energía y gas.'],
      ['Vida de campo','Establo para caballos, gallinero y huerta.'],
      ['Servicios','Energía, agua, internet y gas. Estrato 3.'],
      ['Formas de pago','Precio: $980.000.000 COP. La propietaria acepta recibir el pago en dólares en Estados Unidos, o una casa en Envigado como parte del pago, previa evaluación. La escritura refleja el precio real de la compraventa.'],
      ['Condiciones generales','La propietaria reporta título limpio, sin gravámenes. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'El Peñol, Oriente Antioqueño',
    access:'Zona rural de El Peñol, en el Oriente Antioqueño, con acceso por la vía principal de la vereda. La ubicación exacta y las indicaciones de ingreso se comparten al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  fincaHotelDoradal: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Finca hotel en Doradal',
    location:'Doradal (Puerto Triunfo) · cerca de Hacienda Nápoles · Antioquia, Colombia',
    price:'$2.500.000.000 COP',
    usd:'Precio de venta en pesos colombianos (≈ USD 724.000 como referencia, TRM del 23/12/2026).',
    heroImage:'assets/finca-hotel-doradal/01.webp',
    heroAlt:'Piscina con kiosko de palma y mesas exteriores vista desde el techo de la casa · finca hotel en Doradal',
    storyHeading:'Una finca hotel en tierra caliente, a 1 km de la autopista',
    story:'Ocho cuadras en Doradal, muy cerca de Hacienda Nápoles y a un kilómetro de la autopista Medellín–Bogotá. Tiene tres casas, piscina con kiosko de palma, corredores amplios con hamacas, habitaciones con aire acondicionado y baño, cocina, comedor y zonas verdes. Además cuenta con corral y báscula, así que sirve tanto para descanso y turismo como para ganado.',
    facts:['8 cuadras','3 casas','Piscina','Kiosko de palma','Corral y báscula','1 km'],
    labels:['Área del terreno (≈ 5 ha)','Construcciones','Zona social','Zona social','Uso productivo','De la autopista Medellín–Bogotá'],
    recorridoHeading:'Recorra la finca hotel en video',
    videos:[{src:'assets/finca-hotel-doradal/recorrido.mp4', poster:'assets/finca-hotel-doradal/video-poster.jpg', title:'Finca hotel en Doradal'}],
    gallery:[
      {src:'assets/finca-hotel-doradal/01.webp', alt:'Piscina con kiosko de palma y mesas exteriores vista desde arriba', caption:'Piscina y kiosko'},
      {src:'assets/finca-hotel-doradal/02.webp', alt:'Casa principal de dos niveles con corredores y prado', caption:'Casa principal'},
      {src:'assets/finca-hotel-doradal/03.webp', alt:'Piscina frente a la casa principal bajo cielo azul', caption:'Piscina frente a la casa'},
      {src:'assets/finca-hotel-doradal/04.webp', alt:'Mesas exteriores de concreto junto al prado', caption:'Mesas exteriores'},
      {src:'assets/finca-hotel-doradal/05.webp', alt:'Terraza con techo de madera, hamaca y vista al prado', caption:'Terraza con hamaca'},
      {src:'assets/finca-hotel-doradal/06.webp', alt:'Corredor con techo de madera y mesa de ping pong', caption:'Corredor con ping pong'},
      {src:'assets/finca-hotel-doradal/07.webp', alt:'Sala con muebles turquesa y escalera de madera', caption:'Sala'},
      {src:'assets/finca-hotel-doradal/08.webp', alt:'Cocina integral en madera con nevera', caption:'Cocina'},
      {src:'assets/finca-hotel-doradal/09.webp', alt:'Comedor amplio con ventanas de madera', caption:'Comedor'},
      {src:'assets/finca-hotel-doradal/10.webp', alt:'Habitación con cama doble y ventana de madera', caption:'Habitación'},
      {src:'assets/finca-hotel-doradal/11.webp', alt:'Habitación con techo de madera y dos camas', caption:'Habitación con techo en madera'},
      {src:'assets/finca-hotel-doradal/12.webp', alt:'Baño con lavamanos sobre mueble de madera', caption:'Baño'}
    ],
    detailsHeading:'Características de la finca hotel',
    fullDetails:[
      ['Terreno','8 cuadras (unas 5 hectáreas) en tierra caliente, con prados, árboles y zonas verdes.'],
      ['Construcciones','Tres casas. La casa principal es de dos niveles, con corredores amplios y techo de madera.'],
      ['Habitaciones','Habitaciones con aire acondicionado o ventilador, televisor y minibar; baños con acabados en madera. Número exacto de habitaciones y baños por confirmar.'],
      ['Zonas sociales','Piscina, kiosko de palma, mesas exteriores, corredores con hamacas, mesa de ping pong, sala, cocina y comedor.'],
      ['Uso productivo','Corral y báscula para ganado.'],
      ['Precio','$2.500.000.000 COP. Escríbeme para recibir más fotos, video y coordinar una visita.'],
      ['Condiciones generales','Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'Doradal, Magdalena Medio antioqueño',
    access:'A un kilómetro de la autopista Medellín–Bogotá y del pueblo de Doradal, muy cerca de Hacienda Nápoles. La ubicación exacta se comparte al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  hotelSanLuis: () => propertyPage({
    draft:'DISPONIBLE · DE CONTADO',
    name:'Hotel de cabañas en San Luis',
    location:'San Luis · autopista Medellín–Bogotá · Antioquia, Colombia',
    price:'$800.000.000 COP',
    usd:'Precio para compra de contado, en pesos colombianos (≈ USD 229.000 como referencia). Se vende funcionando y amoblado.',
    heroImage:'assets/hotel-cabanas-san-luis/01.webp',
    heroAlt:'Cabaña en guadua con piscina en medio del bosque · hotel de cabañas en San Luis',
    storyHeading:'Un hotel de cabañas que ya está funcionando, en medio del bosque',
    story:'Un negocio turístico en operación sobre la autopista Medellín–Bogotá, en San Luis, Oriente Antioqueño. Son 2,5 hectáreas de bosque con unos 150 metros de río, cabañas con jacuzzi o tina y aire acondicionado, una cúpula de vidrio entre los árboles, restaurante bar con terraza y piscina natural. Se entrega amoblado y funcionando: lo recibes y sigue operando desde el primer día.',
    facts:['2,5 ha / 6,2 acres','Con jacuzzi','150 m','Restaurante bar','Piscina natural','Funcionando'],
    labels:['Área del terreno','Cabañas','Frente sobre el río','Zona social','Agua','Estado del negocio'],
    hideRecorrido:true,
    gallery:[
      {src:'assets/hotel-cabanas-san-luis/01.webp', alt:'Cabaña en guadua con piscina en el bosque · San Luis', caption:'Cabaña con piscina en el bosque'},
      {src:'assets/hotel-cabanas-san-luis/02.webp', alt:'Cúpula de vidrio entre los árboles · San Luis', caption:'Cúpula de vidrio entre los árboles'},
      {src:'assets/hotel-cabanas-san-luis/03.webp', alt:'Habitación dentro de la cúpula de vidrio · San Luis', caption:'Habitación con vista al bosque'},
      {src:'assets/hotel-cabanas-san-luis/04.webp', alt:'Terraza del restaurante con vista a las montañas · San Luis', caption:'Terraza del restaurante bar'},
      {src:'assets/hotel-cabanas-san-luis/05.webp', alt:'Sala de una cabaña con ventanales · San Luis', caption:'Sala de cabaña con ventanales'},
      {src:'assets/hotel-cabanas-san-luis/06.webp', alt:'Jacuzzi dentro de una cabaña · San Luis', caption:'Cabañas con jacuzzi'},
      {src:'assets/hotel-cabanas-san-luis/07.webp', alt:'Cabaña blanca entre los árboles · San Luis', caption:'Cabaña estilo mediterráneo'},
      {src:'assets/hotel-cabanas-san-luis/08.webp', alt:'Habitación con terraza hacia el bosque · San Luis', caption:'Habitación con terraza'},
      {src:'assets/hotel-cabanas-san-luis/09.webp', alt:'Piscina con zona verde · San Luis', caption:'Piscina'},
      {src:'assets/hotel-cabanas-san-luis/10.webp', alt:'Río con piedras y vegetación · San Luis', caption:'Río dentro del terreno'},
      {src:'assets/hotel-cabanas-san-luis/11.webp', alt:'Cabaña tipo A en madera · San Luis', caption:'Cabaña tipo A'},
      {src:'assets/hotel-cabanas-san-luis/13.webp', alt:'Montañas con niebla vistas desde el hotel · San Luis', caption:'Vista a las montañas'}
    ],
    detailsHeading:'Características del hotel',
    fullDetails:[
      ['Terreno','2,5 hectáreas (6,2 acres aprox.) planas, en medio del bosque, con unos 150 metros de río y 150 metros de frente sobre la autopista Medellín–Bogotá.'],
      ['Cabañas','Cabañas de distintos estilos (guadua, vidrio, tipo A, mediterránea y una cúpula de vidrio), cada una con jacuzzi o tina y aire acondicionado.'],
      ['Zonas comunes','Restaurante bar con terraza, piscina natural, senderos en el bosque y acceso al río. El complejo de cabañas Guaduales tiene además su propia piscina pequeña.'],
      ['Negocio en operación','Hotel funcionando, con registro de turismo (el comprador verifica su vigencia dentro de su debida diligencia). Se vende amoblado y dotado, listo para seguir operando.'],
      ['Servicios y acceso','Vía pavimentada hasta la entrada y nacimiento de agua propio.'],
      ['Precio','$800.000.000 COP, para compra de contado. Escríbeme para recibir más fotos, video y coordinar una visita.'],
      ['Condiciones generales','Información suministrada por el propietario. El comprador realiza su propia debida diligencia legal y técnica antes de avanzar.']
    ],
    accessHeading:'San Luis, Oriente Antioqueño',
    access:'Sobre la autopista Medellín–Bogotá, pasando Cocorná, en jurisdicción de San Luis. La ubicación exacta se comparte al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  rionegroApto: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Apartamento en Rionegro',
    location:'Rionegro · Oriente Antioqueño, Colombia',
    price:'$535.000.000 COP',
    usd:'Precio en pesos colombianos.',
    heroImage:'assets/apartamento-rionegro/01.webp',
    heroAlt:'Vista verde desde el balcón del piso 11 · apartamento en Rionegro',
    storyHeading:'Piso 11 con vista verde, en una unidad cerrada con zonas de club',
    story:'Un apartamento de 65 m² construido en 2020, en el piso 11, con vista a la quebrada, los potreros y las montañas del Oriente. Tiene sala-comedor, cocina integral abierta con barra, tres alcobas, dos baños (la principal con baño propio), dos balcones, zona de ropas, parqueadero y cuarto útil. La unidad cerrada tiene piscina, gimnasio, jacuzzi, sauna, turco, cancha de squash, canchas deportivas, ludoteca y zonas verdes con lago.',
    facts:['65 m² / 700 ft²','3','2','1','Piso 11','2020'],
    labels:['Área del apartamento','Alcobas','Baños','Parqueadero','Altura','Año de construcción'],
    hideRecorrido:true,
    gallery:[
      {src:'assets/apartamento-rionegro/01.webp', alt:'Vista verde desde el balcón del piso 11 · Rionegro', caption:'Vista desde el balcón del piso 11'},
      {src:'assets/apartamento-rionegro/03.webp', alt:'Cocina integral abierta con ventanal hacia la vista · Rionegro', caption:'Cocina abierta con ventanal'},
      {src:'assets/apartamento-rionegro/04.webp', alt:'Sala y cocina con salida al balcón · Rionegro', caption:'Sala con salida al balcón'},
      {src:'assets/apartamento-rionegro/07.webp', alt:'Sala con ventanal hacia las montañas · Rionegro', caption:'Ventanal hacia las montañas'},
      {src:'assets/apartamento-rionegro/06.webp', alt:'Cocina integral con barra · Rionegro', caption:'Cocina integral con barra'},
      {src:'assets/apartamento-rionegro/05.webp', alt:'Alcoba con salida al balcón · Rionegro', caption:'Alcoba con balcón'},
      {src:'assets/apartamento-rionegro/08.webp', alt:'Alcoba con clóset · Rionegro', caption:'Alcoba con clóset'},
      {src:'assets/apartamento-rionegro/02.webp', alt:'Vista a las montañas desde el balcón · Rionegro', caption:'Vista a las montañas'},
      {src:'assets/apartamento-rionegro/09.webp', alt:'Piscina de la unidad · Rionegro', caption:'Piscina'},
      {src:'assets/apartamento-rionegro/10.webp', alt:'Gimnasio de la unidad · Rionegro', caption:'Gimnasio'},
      {src:'assets/apartamento-rionegro/11.webp', alt:'Jacuzzi cubierto de la unidad · Rionegro', caption:'Jacuzzi cubierto'},
      {src:'assets/apartamento-rionegro/12.webp', alt:'Cancha de squash de la unidad · Rionegro', caption:'Cancha de squash'}
    ],
    detailsHeading:'Características del apartamento',
    fullDetails:[
      ['Distribución','65 m² (700 ft² aprox.): sala-comedor, cocina integral abierta con barra, tres alcobas, dos baños (la principal con baño propio), dos balcones y zona de ropas.'],
      ['Cocina','Cocina integral tipo americano con barra, horno, campana extractora y calentador.'],
      ['Ventanas','Persianas en todo el apartamento; la alcoba principal tiene panel japonés y blackout motorizado con control.'],
      ['Parqueadero y cuarto útil','Un parqueadero y cuarto útil.'],
      ['Edificio','Estrato 5. Piso 11 con ascensor, construido en 2020. Administración: $335.268 COP al mes.'],
      ['Zonas comunes','Piscina, gimnasio, jacuzzi, sauna, turco, cancha de squash, canchas de fútbol y baloncesto, ludoteca, zona infantil, salón social, lago y zonas verdes. Unidad cerrada con portería, vigilancia y parqueadero de visitantes.'],
      ['Forma de compra','El apartamento tiene un leasing habitacional con Davivienda. De contado: el comprador paga a Davivienda el saldo del leasing y el resto al propietario; el banco recibe los documentos del comprador y escritura directamente a su nombre, en aproximadamente un mes. Con crédito: la compra debe hacerse con un leasing habitacional de Davivienda.'],
      ['Para invertir','Está desocupado y listo para entregar. Según el propietario, hoy se arrienda en unos $2.600.000 a $2.700.000 COP al mes (valor estimado, no garantizado).'],
      ['Precio de venta','$535.000.000 COP. Escríbeme para coordinar una visita.']
    ],
    accessHeading:'Rionegro, Oriente Antioqueño',
    access:'Sector residencial de Rionegro, cerca de colegios, comercio y vías principales. Unos 30 minutos al aeropuerto José María Córdova y unos 25 minutos a Llanogrande, según Google Maps. La ubicación exacta se comparte al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  lomaBernal: () => propertyPage({
    draft:'DISPONIBLE · NEGOCIABLE',
    name:'Apartamento en Loma de los Bernal',
    location:'Loma de los Bernal · Medellín, Colombia',
    price:'$490.000.000 COP',
    usd:'Precio negociable, en pesos colombianos (≈ USD 148.000 como referencia).',
    heroImage:'assets/apartamento-loma-bernal/01.webp',
    heroAlt:'Cocina integral abierta a la sala con ventanal hacia los árboles · apartamento en Loma de los Bernal',
    storyHeading:'La ubicación de Loma de los Bernal, con los beneficios de estrato 4',
    story:'Un apartamento de 57 m² listo para habitar, con sala-comedor iluminada por un ventanal hacia los árboles, cocina integral con red de gas y horno empotrado, dos habitaciones con clóset y un baño con división en vidrio. Pisos en porcelanato, iluminación LED empotrada y muros en piedra decorativa. Incluye dos parqueaderos y cuarto útil, algo poco común en un apartamento de este tamaño. Al ser estrato 4, disfrutas la ubicación de Loma de los Bernal con servicios públicos e impuesto predial de estrato 4.',
    facts:['57 m² / 614 ft²','2','1','2','Incluido','4'],
    labels:['Área del apartamento','Habitaciones','Baños','Parqueaderos','Cuarto útil','Estrato'],
    recorridoHeading:'Recorre el apartamento',
    videos:[{src:'assets/apartamento-loma-bernal/recorrido.mp4', poster:'assets/apartamento-loma-bernal/video-poster.jpg', title:'Apartamento en Loma de los Bernal · $490 millones COP'}],
    gallery:[
      {src:'assets/apartamento-loma-bernal/01.webp', alt:'Cocina integral abierta a la sala con ventanal · Loma de los Bernal', caption:'Cocina integral abierta a la sala'},
      {src:'assets/apartamento-loma-bernal/02.webp', alt:'Cocina con vista hacia la sala y el ventanal · Loma de los Bernal', caption:'Cocina con red de gas y vista al ventanal'},
      {src:'assets/apartamento-loma-bernal/03.webp', alt:'Sala-comedor con muros en piedra hacia la cocina · Loma de los Bernal', caption:'Sala-comedor con muros en piedra'},
      {src:'assets/apartamento-loma-bernal/04.webp', alt:'Sala con ventanal hacia los árboles · Loma de los Bernal', caption:'Ventanal hacia los árboles'},
      {src:'assets/apartamento-loma-bernal/05.webp', alt:'Cocina integral con horno empotrado · Loma de los Bernal', caption:'Cocina integral con horno empotrado'},
      {src:'assets/apartamento-loma-bernal/06.webp', alt:'Habitación principal con clóset en madera y ventana · Loma de los Bernal', caption:'Habitación principal con clóset'},
      {src:'assets/apartamento-loma-bernal/07.webp', alt:'Zona social con muro en piedra · Loma de los Bernal', caption:'Zona social con muro en piedra'},
      {src:'assets/apartamento-loma-bernal/08.webp', alt:'Habitación con muro en piedra y ventana · Loma de los Bernal', caption:'Habitación con muro en piedra'},
      {src:'assets/apartamento-loma-bernal/09.webp', alt:'Habitación con clóset en madera · Loma de los Bernal', caption:'Segunda habitación con clóset'},
      {src:'assets/apartamento-loma-bernal/10.webp', alt:'Baño con división en vidrio · Loma de los Bernal', caption:'Baño con división en vidrio'}
    ],
    detailsHeading:'Características del apartamento',
    fullDetails:[
      ['Distribución','57 m² (614 ft² aprox.): sala-comedor, cocina integral, dos habitaciones con clóset, un baño y cuarto útil.'],
      ['Cocina','Cocina integral con estufa a gas, red de gas, horno empotrado y campana extractora.'],
      ['Acabados','Piso en porcelanato, iluminación LED empotrada, cornisas y muros en piedra decorativa.'],
      ['Parqueaderos y cuarto útil','Dos parqueaderos (uno cubierto y uno descubierto) y cuarto útil.'],
      ['Estrato 4','Ubicación en Loma de los Bernal con servicios públicos e impuesto predial de estrato 4.'],
      ['Piso, administración y predial','Piso 4. Administración de $290.000 COP mensuales y predial de $1.440.000 COP al año, según la propietaria.'],
      ['Zonas comunes','Piscinas, canchas, sauna, turco y salón social, según la propietaria.'],
      ['Precio de venta','$490.000.000 COP, negociable. Escríbeme para coordinar una visita.']
    ],
    accessHeading:'Loma de los Bernal, Medellín',
    access:'Sector residencial de Loma de los Bernal, en Medellín, con comercio y vías principales cercanas. La ubicación exacta y las indicaciones de ingreso se comparten al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  santuario: () => propertyPage({
    draft:'DISPONIBLE · 7 LOTES CAMPESTRES',
    name:'Lotes campestres en Santuario',
    location:'Santuario · Oriente Antioqueño, Colombia',
    price:'Desde $295.000.000 COP',
    usd:'Precios en pesos colombianos por lote, negociables. También se vende la finca completa.',
    heroImage:'assets/lotes-santuario/foto-1.webp',
    heroAlt:'Lote campestre con pasto y vista a las montañas en Santuario',
    storyHeading:'Tierra con vista a las montañas del Oriente Antioqueño.',
    story:'Siete lotes campestres en Santuario, en el Oriente Antioqueño, rodeados de montañas, vegetación nativa y aire limpio. Desde 3.928 m² hasta 15.000 m², cada uno con su propia matrícula independiente: matrícula al 100%. Tierra a su nombre, para guardar o disfrutar. El lote 1 incluye casa y dos bodegas.',
    facts:['7 lotes','Desde 3.928 m²','Desde 0,97 acres','≈ 4,3 ha','Casa y 2 bodegas','Desde $295M COP'],
    labels:['Disponibles','Área por lote','Área en acres','Área total disponible','Incluidas en el lote 1','Precio por lote'],
    recorridoHeading:'Conozca los lotes en video',
    videos:[{src:'assets/lotes-santuario/recorrido.mp4',poster:'assets/lotes-santuario/video-poster.jpg',title:'Recorrido de los lotes campestres en Santuario'}],
    gallery:[
      {src:'assets/lotes-santuario/foto-1.webp',alt:'Lote con pasto y vista a las montañas',caption:'Vista a las montañas'},
      {src:'assets/lotes-santuario/foto-2.webp',alt:'Vegetación nativa y montañas al fondo',caption:'Vegetación nativa'},
      {src:'assets/lotes-santuario/foto-3.webp',alt:'Árboles y paisaje del Oriente Antioqueño',caption:'Paisaje del Oriente Antioqueño'},
      {src:'assets/lotes-santuario/foto-4.webp',alt:'Terreno con vegetación y vista al valle',caption:'Vista al valle'},
      {src:'assets/lotes-santuario/foto-5.webp',alt:'Árboles y vegetación dentro de los lotes',caption:'Naturaleza en cada lote'},
      {src:'assets/lotes-santuario/plano-lotes.webp',alt:'Plano ilustrativo de los siete lotes disponibles',caption:'Plano ilustrativo de los lotes'}
    ],
    detailsHeading:'Lotes disponibles y precios',
    fullDetails:[
      ['<span id="lote-1" style="scroll-margin-top:110px">Lote 1 · 15.000 m²</span>','<img src="assets/lotes-santuario/lote-1.webp" alt="Plano con el lote 1 resaltado: 15.000 m², $1.350 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">Hectárea y media, con casa y dos bodegas. Matrícula al 100%: tiene su propia matrícula independiente. $1.350.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%201%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 1</a>'],
      ['<span id="lote-2" style="scroll-margin-top:110px">Lote 2 · 3.928 m²</span>','<img src="assets/lotes-santuario/lote-2.webp" alt="Plano con el lote 2 resaltado: 3.928 m², $295 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">El precio más bajo de los 7 lotes. Matrícula al 100%: tiene su propia matrícula independiente. $295.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%202%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 2</a>'],
      ['<span id="lote-3" style="scroll-margin-top:110px">Lote 3 · 5.256 m²</span>','<img src="assets/lotes-santuario/lote-3.webp" alt="Plano con el lote 3 resaltado: 5.256 m², $399 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">Más de 5.000 m² a su nombre. Matrícula al 100%: tiene su propia matrícula independiente. $399.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%203%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 3</a>'],
      ['<span id="lote-4" style="scroll-margin-top:110px">Lote 4 · 5.929 m²</span>','<img src="assets/lotes-santuario/lote-4.webp" alt="Plano con el lote 4 resaltado: 5.929 m², $440 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">El más grande de los lotes sin casa. Matrícula al 100%: tiene su propia matrícula independiente. $440.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%204%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 4</a>'],
      ['<span id="lote-5" style="scroll-margin-top:110px">Lote 5 · 4.373 m²</span>','<img src="assets/lotes-santuario/lote-5.webp" alt="Plano con el lote 5 resaltado: 4.373 m², $325 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">El punto medio entre precio y espacio. Matrícula al 100%: tiene su propia matrícula independiente. $325.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%205%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 5</a>'],
      ['<span id="lote-6" style="scroll-margin-top:110px">Lote 6 · 4.062 m²</span>','<img src="assets/lotes-santuario/lote-6.webp" alt="Plano con el lote 6 resaltado: 4.062 m², $305 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">Unos $75.000 por metro cuadrado. Matrícula al 100%: tiene su propia matrícula independiente. $305.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%206%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 6</a>'],
      ['<span id="lote-7" style="scroll-margin-top:110px">Lote 7 · 4.175 m²</span>','<img src="assets/lotes-santuario/lote-7.webp" alt="Plano con el lote 7 resaltado: 4.175 m², $310 millones" loading="lazy" width="900" height="1125" style="width:100%;max-width:440px;height:auto;display:block;margin:0 0 16px">Tierra a su nombre, para guardar o disfrutar. El lote de al lado ya se vendió. Matrícula al 100%: tiene su propia matrícula independiente. $310.000.000 COP, negociable.<br><a href="https://wa.me/17044881409?text=Hola%2C%20Michelle.%20Me%20interesa%20el%20LOTE%207%20en%20Santuario." target="_blank" rel="noopener" style="display:inline-block;padding:12px 0;font-weight:500;text-decoration:underline">Preguntar por el lote 7</a>'],
      ['Finca completa','Los siete lotes disponibles por $2.250.000.000 COP. Precios negociables; consulte las condiciones de forma privada.']
    ],
    access:'Ubicados en Santuario, Oriente Antioqueño, a unos 15 minutos en carro del pueblo por la autopista Medellín–Bogotá. La ruta de acceso, el punto de encuentro y la ubicación exacta se comparten al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  santuarioFinca: () => propertyPage({
    draft:'DISPONIBLE · FINCA PRODUCTIVA',
    name:'Finca productiva en Santuario',
    location:'Santuario · Oriente Antioqueño, Colombia',
    price:'$1.500.000.000 COP',
    usd:'Precio en pesos colombianos por la finca completa de 7 hectáreas.',
    heroImage:'assets/finca-santuario-el-morro/01.webp',
    heroAlt:'Casa de la finca entre cultivos de granadilla y montañas en Santuario',
    storyHeading:'Siete hectáreas con agua propia y un cultivo que ya produce.',
    story:'Finca de unas 7 hectáreas en Santuario, Oriente Antioqueño, a unos 15 minutos del pueblo. Tiene nacimiento de agua propio, una quebrada dentro del terreno y un cultivo de granadilla en plena producción que se entrega con la finca. Incluye una casa campesina tradicional con corredor. Se vende únicamente como finca completa.',
    facts:['≈ 7 ha','Nacimiento propio','Granadilla','Quebrada','Casa campesina','≈ 15 min'],
    labels:['Área total','Agua','Cultivo en producción','Dentro de la finca','Construcción','Al pueblo de Santuario'],
    recorridoHeading:'Conozca la finca en video',
    videos:[{src:'assets/finca-santuario-el-morro/recorrido.mp4',poster:'assets/finca-santuario-el-morro/video-poster.jpg',title:'Recorrido de la finca productiva en Santuario'}],
    gallery:[
      {src:'assets/finca-santuario-el-morro/01.webp',alt:'Casa de la finca rodeada de cultivos en ladera',caption:'La finca y sus cultivos'},
      {src:'assets/finca-santuario-el-morro/02.webp',alt:'Corredor de madera de la casa campesina',caption:'Corredor de la casa'},
      {src:'assets/finca-santuario-el-morro/03.webp',alt:'Ladera sembrada con vista a las montañas',caption:'Cultivo en producción'},
      {src:'assets/finca-santuario-el-morro/04.webp',alt:'Cultivos verdes en las laderas de la finca',caption:'Tierra productiva'},
      {src:'assets/finca-santuario-el-morro/05.webp',alt:'Casa campesina con techo de teja',caption:'Casa campesina'},
      {src:'assets/finca-santuario-el-morro/06.webp',alt:'Quebrada que pasa por la finca',caption:'Quebrada dentro de la finca'},
      {src:'assets/finca-santuario-el-morro/07.webp',alt:'Paisaje de montaña del Oriente Antioqueño',caption:'Paisaje del Oriente'},
      {src:'assets/finca-santuario-el-morro/08.webp',alt:'Carretera destapada de acceso a la finca',caption:'Vía de acceso'}
    ],
    detailsHeading:'Detalles de la finca',
    fullDetails:[
      ['Área','Aproximadamente 7 hectáreas. Se vende la finca completa; no se vende por partes.'],
      ['Agua','Nacimiento de agua propio y una quebrada dentro de la finca.'],
      ['Cultivo','Granadilla en producción, que se entrega con la finca.'],
      ['Construcción','Casa campesina tradicional con corredor y servicio de luz.'],
      ['Escrituras','Dos escrituras independientes, libres de gravámenes, que se negocian juntas.'],
      ['Acceso','Carretera destapada en buen estado por la que entra cualquier vehículo.'],
      ['Precio de venta','$1.500.000.000 COP por la finca completa. Escríbeme para recibir la ficha completa y coordinar una visita.']
    ],
    access:'Ubicada en Santuario, Oriente Antioqueño, a unos 15 minutos del pueblo y cerca de la autopista Medellín–Bogotá. La ruta de acceso y la ubicación exacta se comparten al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  copacabana: () => propertyPage({
    draft:'DISPONIBLE · LOTE URBANO',
    name:'Lote urbano en venta en Copacabana',
    location:'Copacabana · Antioquia, Colombia',
    price:'USD $2,600,000',
    usd:'Precio de venta en dólares estadounidenses.',
    heroImage:'assets/copacabana/photo-1.webp',
    heroAlt:'Vista horizontal del terreno abierto y los árboles del lote en Copacabana',
    story:'Lote de 8.805 m² según levantamiento topográfico, ubicado a 2 minutos del parque principal de Copacabana y a 1 minuto de la Autopista Norte. Una oportunidad para inversionistas y desarrolladores interesados en un proyecto que integre vivienda, comercio y estacionamiento en el norte del Valle de Aburrá.',
    facts:['8.805 m²','94,780 sq ft','2.18 acres','2 min','1 min','USD $2,600,000'],
    labels:['Área del terreno','Área en pies cuadrados','Área en acres','Del parque principal','De Autopista Norte','Precio de venta'],
    recorridoHeading:'Conozca el lote en video',
    videos:[{src:'assets/copacabana/recorrido.mp4',poster:'assets/copacabana/video-poster.jpg',title:'Recorrido del lote urbano en Copacabana'}],
    gallery:[
      {src:'assets/copacabana/photo-1.webp',alt:'Terreno abierto con árboles y vegetación en Copacabana',caption:'Vista del terreno abierto'},
      {src:'assets/copacabana/photo-3.webp',alt:'Árboles y relieve del lote en Copacabana',caption:'Vegetación y relieve del terreno'},
      {src:'assets/copacabana/photo-2.webp',alt:'Vista del lote y su entorno inmediato',caption:'Entorno del lote'}
    ],
    detailsHeading:'Potencial de desarrollo residencial y comercial',
    fullDetails:[
      ['Vivienda multifamiliar','La propuesta contempla 2–3 torres de apartamentos como posibilidad de desarrollo.'],
      ['Zona comercial','Espacios propuestos para supermercado, farmacia y otros locales comerciales, integrados con el componente residencial.'],
      ['Estacionamiento','La propuesta incluye un edificio de parqueaderos para atender a residentes y visitantes del sector.'],
      ['Viabilidad del proyecto','Los usos propuestos, el número de torres y la capacidad de construcción están sujetos a la normativa aplicable y a las autorizaciones correspondientes. El comprador deberá realizar sus propios estudios de viabilidad y la debida diligencia técnica y jurídica.']
    ],
    accessHeading:'Cerca del parque principal y de Autopista Norte',
    access:'Ubicado en Copacabana, Antioquia, a 2 minutos del parque principal y a 1 minuto de la Autopista Norte. Los tiempos de desplazamiento pueden variar según la ruta y el tráfico. La ubicación exacta y las indicaciones se comparten al coordinar una visita.',
    hideUses:true,
    details:false
  }),
  lalinde: () => propertyPage({
  "draft": "DISPONIBLE · AMOBLADO",
  "name": "Apartaestudio amoblado en El Poblado",
  "location": "Sector La Linde · El Poblado, Medellín, Antioquia",
  "price": "$697.000.000 COP",
  "usd": "La equivalencia en USD se calcula con la tasa vigente al consultar.",
  "heroImage": "assets/apartaestudio-lalinde/02.webp",
  "heroAlt": "Sala, cocina abierta y balcón · apartaestudio en Lalinde, El Poblado",
  "ownerAuthorized": false,
  "hideRecorrido": true,
  "story": "Un apartaestudio amoblado en el sector La Linde de El Poblado, a pasos de Provenza. Su sala y cocina abierta se conectan con un amplio balcón con vista urbana, mientras la habitación dispone de baño privado y vestier. Una opción para quienes buscan vivir en Medellín o contar con una segunda vivienda cerca de restaurantes y servicios.",
  "facts": [
    "76 m² / 818 ft² aprox.",
    "1",
    "1 completo + 1 social",
    "2",
    "$650.000 COP/mes",
    "Amoblado"
  ],
  "labels": [
    "Área construida",
    "Habitación",
    "Baños",
    "Parqueaderos",
    "Administración",
    "Entrega"
  ],
  "hideUses": true,
  "accessHeading": "",
  "detailsHeading": "Características y condiciones informadas",
  "fullDetails": [
    [
      "Área",
      "76 m² de área construida, equivalentes a aproximadamente 818 ft²."
    ],
    [
      "Distribución y mobiliario",
      "Una habitación con baño privado y vestier, baño social, sala, comedor, cocina abierta equipada, balcón amplio y zona de lavandería. Se ofrece amoblado."
    ],
    [
      "Acabados y equipamiento",
      "Inmueble reformado con cocina integral, clósets, calentador, gas domiciliario y citófono."
    ],
    [
      "Parqueaderos y depósito",
      "Dos parqueaderos y depósito. El edificio también cuenta con parqueadero de visitantes."
    ],
    [
      "Edificio y seguridad",
      "Edificio en urbanización cerrada con portería 24 horas, vigilancia, circuito cerrado de televisión, ascensor y shut de basuras."
    ],
    [
      "Zonas comunes",
      "Gimnasio, área social y zonas húmedas."
    ],
    [
      "Administración y estrato",
      "La administración es de $650.000 COP mensuales. Estrato 6."
    ],
    [
      "Ubicación",
      "Sector La Linde, El Poblado, Medellín, cerca de Provenza, restaurantes, tiendas, parques y transporte público, con acceso pavimentado y ubicación exterior."
    ],
    [
      "Condiciones de venta",
      "Precio de venta: $697.000.000 COP. Se admiten mascotas."
    ]
  ],
  "access": "Ubicado en el sector La Linde de El Poblado, Medellín, a pasos de Provenza y cerca de restaurantes, tiendas, parques y transporte público. La dirección exacta y el punto de encuentro se comparten al coordinar la visita.",
  "gallery": [
    {
      "src": "assets/apartaestudio-lalinde/01.webp",
      "alt": "Sala con salida al balcón · apartaestudio en Lalinde, El Poblado",
      "caption": "Sala con salida al balcón"
    },
    {
      "src": "assets/apartaestudio-lalinde/02.webp",
      "alt": "Sala, cocina abierta y balcón · apartaestudio en Lalinde, El Poblado",
      "caption": "Sala, cocina abierta y balcón"
    },
    {
      "src": "assets/apartaestudio-lalinde/03.webp",
      "alt": "Vista general del área social · apartaestudio en Lalinde, El Poblado",
      "caption": "Vista general del área social"
    },
    {
      "src": "assets/apartaestudio-lalinde/04.webp",
      "alt": "Sala y cocina integrada · apartaestudio en Lalinde, El Poblado",
      "caption": "Sala y cocina integrada"
    },
    {
      "src": "assets/apartaestudio-lalinde/05.webp",
      "alt": "Cocina equipada con barra · apartaestudio en Lalinde, El Poblado",
      "caption": "Cocina equipada con barra"
    },
    {
      "src": "assets/apartaestudio-lalinde/06.webp",
      "alt": "Sala y comedor desde la cocina · apartaestudio en Lalinde, El Poblado",
      "caption": "Sala y comedor desde la cocina"
    },
    {
      "src": "assets/apartaestudio-lalinde/07.webp",
      "alt": "Área social y balcón · apartaestudio en Lalinde, El Poblado",
      "caption": "Área social y balcón"
    },
    {
      "src": "assets/apartaestudio-lalinde/08.webp",
      "alt": "Comedor · apartaestudio en Lalinde, El Poblado",
      "caption": "Comedor"
    },
    {
      "src": "assets/apartaestudio-lalinde/09.webp",
      "alt": "Balcón y vista urbana · apartaestudio en Lalinde, El Poblado",
      "caption": "Balcón y vista urbana"
    },
    {
      "src": "assets/apartaestudio-lalinde/10.webp",
      "alt": "Vista desde el balcón · apartaestudio en Lalinde, El Poblado",
      "caption": "Vista desde el balcón"
    },
    {
      "src": "assets/apartaestudio-lalinde/11.webp",
      "alt": "Baño social · apartaestudio en Lalinde, El Poblado",
      "caption": "Baño social"
    },
    {
      "src": "assets/apartaestudio-lalinde/12.webp",
      "alt": "Habitación y acceso al vestier · apartaestudio en Lalinde, El Poblado",
      "caption": "Habitación y acceso al vestier"
    },
    {
      "src": "assets/apartaestudio-lalinde/13.webp",
      "alt": "Habitación con salida al balcón · apartaestudio en Lalinde, El Poblado",
      "caption": "Habitación con salida al balcón"
    },
    {
      "src": "assets/apartaestudio-lalinde/14.webp",
      "alt": "Habitación y baño privado · apartaestudio en Lalinde, El Poblado",
      "caption": "Habitación y baño privado"
    },
    {
      "src": "assets/apartaestudio-lalinde/15.webp",
      "alt": "Baño principal · apartaestudio en Lalinde, El Poblado",
      "caption": "Baño principal"
    },
    {
      "src": "assets/apartaestudio-lalinde/16.webp",
      "alt": "Vestier · apartaestudio en Lalinde, El Poblado",
      "caption": "Vestier"
    },
    {
      "src": "assets/apartaestudio-lalinde/17.webp",
      "alt": "Zona social exterior del edificio · apartaestudio en Lalinde, El Poblado",
      "caption": "Zona social exterior del edificio"
    },
    {
      "src": "assets/apartaestudio-lalinde/18.webp",
      "alt": "Gimnasio del edificio · apartaestudio en Lalinde, El Poblado",
      "caption": "Gimnasio del edificio"
    }
  ],
  "details": false
}),
  sabaneta: () => propertyPage({
  "draft": "DISPONIBLE",
  "name": "Dúplex en Aves María, Sabaneta",
  "location": "Sabaneta, Antioquia · sector Aves María",
  "price": "$860.000.000 COP",
  "usd": "Precio de venta informado por la propietaria. La equivalencia en USD se calcula con la tasa vigente al consultar.",
  "heroImage": "assets/sabaneta/03_Cocina.jpg",
  "heroAlt": "Cocina integral reformada con isla del dúplex en Sabaneta",
  "ownerAuthorized": false,
  "story": "Tres habitaciones y dos niveles para distribuir su vida con comodidad, a pocos minutos caminando del Parque Principal de Sabaneta. La sala-comedor iluminada y la cocina integral reformada se complementan con una despensa independiente, zona de ropas y cuarto útil. Dentro de la unidad, las zonas comunes ofrecen espacios para nadar, ejercitarse y reunirse.",
  "facts": [
    "114 m² / 1.227 ft² aprox.",
    "3",
    "3 completos",
    "8 y 9",
    "Privado",
    "4"
  ],
  "labels": [
    "Área",
    "Habitaciones",
    "Baños",
    "Pisos",
    "Parqueadero",
    "Estrato"
  ],
  "uses": [
    "Vivienda principal",
    "Segunda vivienda"
  ],
  "detailsHeading": "Características informadas por la propietaria",
  "fullDetails": [
    [
      "Distribución",
      "Apartamento dúplex de 114 m² en los pisos octavo y noveno, con tres habitaciones con clóset y tres baños completos."
    ],
    [
      "Cocina y espacios sociales",
      "Cocina integral completamente reformada. Sala y comedor amplios, con buena iluminación natural."
    ],
    [
      "Almacenamiento y servicios",
      "Despensa independiente y zona de ropas. Cuarto útil amplio e iluminado, ubicado junto al parqueadero privado."
    ],
    [
      "Seguridad",
      "Unidad cerrada con portería y vigilancia 24 horas. Estrato 4."
    ],
    [
      "Zonas comunes",
      "Piscina, gimnasio al aire libre, salón social versátil, juegos infantiles, zonas verdes, sauna y turco. El salón social se muestra vacío; no se ofrece mobiliario para eventos."
    ],
    [
      "Ubicación caminable",
      "A pocos minutos caminando del Parque Principal de Sabaneta, cerca de comercios, restaurantes, supermercados, colegios, iglesias y transporte público."
    ],
    [
      "Precio y costos",
      "Precio solicitado: $860.000.000 COP. Administración de aproximadamente $600.000 COP mensuales y predial anual de aproximadamente $3.650.000 COP, según cifras previamente informadas; estos costos están pendientes de reconfirmación y pueden cambiar."
    ],
    [
      "Visitas",
      "Visitas con cita previa. Escríbame “Dúplex” para recibir información y coordinar una visita."
    ]
  ],
  "access": "Sector Aves María, Sabaneta. La propietaria informa que el Parque Principal está a pocos minutos caminando. La dirección exacta y las instrucciones de ingreso se comparten al coordinar la visita.",
  "gallery": [
    {
      "src": "assets/sabaneta/01_Sala_comedor.jpg",
      "alt": "Sala y comedor del dúplex en Sabaneta",
      "caption": "Sala y comedor"
    },
    {
      "src": "assets/sabaneta/02_Sala_escaleras.jpg",
      "alt": "Sala y acceso al segundo nivel del dúplex en Sabaneta",
      "caption": "Sala y acceso al segundo nivel"
    },
    {
      "src": "assets/sabaneta/03_Cocina.jpg",
      "alt": "Cocina integral reformada del dúplex en Sabaneta",
      "caption": "Cocina integral reformada"
    },
    {
      "src": "assets/sabaneta/13_Despensa.jpg",
      "alt": "Despensa independiente del dúplex en Sabaneta",
      "caption": "Despensa independiente"
    },
    {
      "src": "assets/sabaneta/05_Escaleras.jpg",
      "alt": "Escaleras interiores del dúplex en Sabaneta",
      "caption": "Escaleras interiores"
    },
    {
      "src": "assets/sabaneta/06_Habitacion_principal.jpg",
      "alt": "Habitación principal del dúplex en Sabaneta",
      "caption": "Habitación principal"
    },
    {
      "src": "assets/sabaneta/07_Habitacion_secundaria.jpg",
      "alt": "Habitación secundaria del dúplex en Sabaneta",
      "caption": "Habitación secundaria"
    },
    {
      "src": "assets/sabaneta/08_Estudio.jpg",
      "alt": "Espacio presentado como estudio del dúplex en Sabaneta",
      "caption": "Espacio presentado como estudio"
    },
    {
      "src": "assets/sabaneta/11_Vestier.jpg",
      "alt": "Clóset y almacenamiento del dúplex en Sabaneta",
      "caption": "Clóset y almacenamiento"
    },
    {
      "src": "assets/sabaneta/09_Bano_claro.jpg",
      "alt": "Baño claro del dúplex en Sabaneta",
      "caption": "Baño claro"
    },
    {
      "src": "assets/sabaneta/10_Bano_oscuro.jpg",
      "alt": "Baño oscuro del dúplex en Sabaneta",
      "caption": "Baño oscuro"
    },
    {
      "src": "assets/sabaneta/12_Zona_ropas.jpg",
      "alt": "Zona de ropas del dúplex en Sabaneta",
      "caption": "Zona de ropas"
    },
    {
      "src": "assets/sabaneta/14_Piscinas_edificio.jpg",
      "alt": "Piscina principal, piscina infantil y banca",
      "caption": "Piscina principal, piscina infantil y banca"
    },
    {
      "src": "assets/sabaneta/16_Sauna.jpg",
      "alt": "Sauna",
      "caption": "Sauna"
    },
    {
      "src": "assets/sabaneta/17_Turco.jpg",
      "alt": "Turco",
      "caption": "Turco"
    },
    {
      "src": "assets/sabaneta/15_Salon_social.jpg",
      "alt": "Salón social versátil",
      "caption": "Salón social versátil"
    },
    {
      "src": "assets/sabaneta/19_Gimnasio_exterior.jpg",
      "alt": "Gimnasio al aire libre",
      "caption": "Gimnasio al aire libre"
    },
    {
      "src": "assets/sabaneta/20_Juegos_infantiles.jpg",
      "alt": "Juegos infantiles",
      "caption": "Juegos infantiles"
    },
    {
      "src": "assets/sabaneta/23_Zonas_verdes.jpg",
      "alt": "Zonas verdes",
      "caption": "Zonas verdes"
    },
    {
      "src": "assets/sabaneta/24_Parqueadero.jpg",
      "alt": "Parqueadero privado",
      "caption": "Parqueadero privado"
    },
    {
      "src": "assets/sabaneta/25_Cuarto_util.jpg",
      "alt": "Cuarto útil",
      "caption": "Cuarto útil"
    }
  ],
  "details": false,
  "recorridoHeading": "Conozca el dúplex y sus zonas comunes"
}),
  pobladoPenthouse: () => propertyPage({
    draft:'DISPONIBLE · PARA REFORMA TOTAL',
    name:'Penthouse de dos niveles en El Poblado',
    location:'El Poblado, Medellín',
    price:'$1.790 millones COP',
    usd:'Precio de venta en pesos colombianos. La disponibilidad y las condiciones de venta se confirman antes de coordinar una visita.',
    heroImage:'assets/poblado-penthouse/01_hero_staircase_city_view.jpg',
    heroAlt:'Penthouse de dos niveles en El Poblado con escalera interior y vista urbana',
    story:'Un penthouse de dos niveles y más de 270 m² en El Poblado, pensado para quien busca amplitud, privacidad y la oportunidad de crear una residencia completamente a su medida. La propiedad está para reformar en su totalidad y se encuentra en un edificio de baja densidad, con solo 12 apartamentos, muy cerca del centro comercial Oviedo. Sus dos niveles reúnen áreas sociales generosas, terrazas, espacios de trabajo y ambientes flexibles que permiten proyectar una renovación integral con identidad propia.',
    facts:['Más de 270 m²','Dos niveles','Reforma total','12 apartamentos','El Poblado','Cerca de Oviedo'],
    labels:['Área interior reportada','Distribución','Estado actual','Edificio de baja densidad','Sector','Ubicación estratégica'],
    uses:['Residencia principal','Proyecto de renovación integral','Trabajo desde casa','Taller de arte u oficina','Vida interior y exterior'],
    detailsHeading:'Características principales del penthouse',
    fullDetails:[
      ['Distribución en dos niveles','Más de 270 m² distribuidos en dos niveles, con amplias áreas sociales, espacios privados y circulación interior mediante escalera.'],
      ['Proyecto para reforma total','La propiedad requiere una renovación integral. Esto permite replantear acabados, cocina, baños y ambientes de acuerdo con las necesidades y el estilo del próximo propietario.'],
      ['Espacios flexibles','Además de las áreas residenciales, cuenta con un espacio utilizado como taller de arte y una oficina adicional al otro lado del muro, ideales para trabajo remoto, estudio o actividades creativas.'],
      ['Terrazas y conexión exterior','Varios espacios se conectan con terrazas cubiertas y abiertas, vegetación y luz natural, creando posibilidades para zonas de descanso, comedor exterior y entretenimiento.'],
      ['Sauna y áreas complementarias','La propiedad incluye un sauna en madera, además de espacios auxiliares que pueden integrarse al nuevo diseño durante la reforma.'],
      ['Edificio y acceso','Ubicado en un edificio de solo 12 apartamentos. La propiedad cuenta con acceso por ascensor y entrada privada, según lo observado durante la visita.'],
      ['Condiciones de venta','Precio de venta: $1.790 millones COP. La disponibilidad, la administración y las condiciones específicas de venta se confirman antes de coordinar una visita. El comprador deberá realizar su propia debida diligencia legal, financiera y técnica.']
    ],
    access:'Ubicado en El Poblado, Medellín, muy cerca del centro comercial Oviedo y de los servicios del sector. La dirección exacta y las indicaciones de ingreso se comparten únicamente al coordinar una visita.',
    gallery:[
      {src:'assets/poblado-penthouse/01_hero_staircase_city_view.jpg', alt:'Escalera interior y ventanal con vista urbana', caption:'Escalera y vista urbana'},
      {src:'assets/poblado-penthouse/02_open_social_area.jpg', alt:'Área social amplia con ventanales y vegetación interior', caption:'Área social abierta'},
      {src:'assets/poblado-penthouse/04_formal_dining_room.jpg', alt:'Comedor formal del penthouse', caption:'Comedor formal'},
      {src:'assets/poblado-penthouse/05_duplex_staircase.jpg', alt:'Escalera principal del penthouse junto al ventanal', caption:'Escalera entre los dos niveles'},
      {src:'assets/poblado-penthouse/06_main_kitchen.jpg', alt:'Cocina principal con ventana amplia', caption:'Cocina principal'},
      {src:'assets/poblado-penthouse/07_kitchen_appliance_wall.jpg', alt:'Zona de hornos y almacenamiento de la cocina', caption:'Cocina y electrodomésticos'},
      {src:'assets/poblado-penthouse/08_bedroom_one.jpg', alt:'Alcoba con espacio de trabajo junto a la ventana', caption:'Alcoba'},
      {src:'assets/poblado-penthouse/09_primary_bedroom.jpg', alt:'Alcoba amplia con acceso directo al balcón', caption:'Alcoba con acceso al balcón'},
      {src:'assets/poblado-penthouse/10_primary_bedroom_balcony.jpg', alt:'Vista adicional de la alcoba principal y su acceso al exterior', caption:'Alcoba principal y balcón'},
      {src:'assets/poblado-penthouse/11_bedroom_two.jpg', alt:'Vista adicional de la alcoba principal junto al baño principal', caption:'Alcoba principal'},
      {src:'assets/poblado-penthouse/12_primary_bath_tub.jpg', alt:'Baño de la alcoba principal con jacuzzi', caption:'Baño de la alcoba principal con jacuzzi'},
      {src:'assets/poblado-penthouse/13_primary_bath_double_vanity.jpg', alt:'Baño con dos lavamanos y ducha en vidrio', caption:'Baño con doble lavamanos'},
      {src:'assets/poblado-penthouse/14_art_studio.jpg', alt:'Espacio interior utilizado como taller de arte', caption:'Taller de arte'},
      {src:'assets/poblado-penthouse/15_flex_room_from_terrace.jpg', alt:'Espacio flexible visto desde la terraza', caption:'Espacio flexible y terraza'},
      {src:'assets/poblado-penthouse/16_covered_terrace_lounge.jpg', alt:'Terraza cubierta con sala exterior', caption:'Terraza cubierta'},
      {src:'assets/poblado-penthouse/17_long_covered_terrace.jpg', alt:'Terraza longitudinal con comedor exterior y vegetación', caption:'Terraza y comedor exterior'},
      {src:'assets/poblado-penthouse/18_open_terrace.jpg', alt:'Terraza abierta con vegetación', caption:'Terraza abierta'},
      {src:'assets/poblado-penthouse/19_private_entry.jpg', alt:'Entrada privada del penthouse', caption:'Entrada privada'},
      {src:'assets/poblado-penthouse/20_private_elevator.jpg', alt:'Ascensor de acceso al penthouse', caption:'Acceso por ascensor'},
      {src:'assets/poblado-penthouse/21_wood_sauna.jpg', alt:'Sauna interior revestido en madera', caption:'Sauna en madera'},
      {src:'assets/poblado-penthouse/22_additional_office.jpg', alt:'Oficina adicional con techo alto en madera y ventanales', caption:'Oficina adicional'}
    ],
    hideRecorrido:true,
    details:false
  }),
  carmenViboral: () => propertyPage({
    draft:'DISPONIBLE · SE ESTUDIA PERMUTA',
    name:'Casa campestre en El Carmen de Viboral',
    location:'El Carmen de Viboral · Oriente Antioqueño, Colombia',
    price:'$850.000.000 COP',
    usd:'Precio de venta en pesos colombianos (≈ USD 200.000 como referencia).',
    heroImage:'assets/casa-carmen-viboral/01.webp',
    heroAlt:'Fachada de la casa campestre en El Carmen de Viboral rodeada de montaña',
    storyHeading:'Techos a doble altura y ventanales al bosque.',
    story:'Una casa campestre de construcción reciente, de 210 m² aproximados, sobre 3.400 m² de tierra totalmente cercada que linda con una quebrada natural y tiene una zona plana lista para aprovechar, en El Carmen de Viboral. La sala y la cocina a doble altura se abren al bosque con grandes ventanales, y la casa suma dos habitaciones, dos baños, oficina, dos cuartos útiles, patio y espacio para chimenea. Tiene baños y pisos terminados y algunos espacios en obra gris, para terminarla a tu gusto.',
    facts:['3.400 m² / 36.597 ft²','210 m² / 2.260 ft²','2 + oficina','2','Fibra óptica','Se estudia'],
    labels:['Lote cercado','Construcción','Habitaciones','Baños','Internet','Permuta'],
    uses:['Residencia permanente','Segunda vivienda','Trabajo remoto','Vida en el campo'],
    recorridoHeading:'Entra conmigo a la casa',
    videos:[{src:'assets/casa-carmen-viboral/recorrido.mp4', poster:'assets/casa-carmen-viboral/video-poster.jpg', title:'Casa campestre en El Carmen de Viboral · $850 millones COP'}],
    gallery:[
      {src:'assets/casa-carmen-viboral/01.webp', alt:'Fachada de la casa campestre en El Carmen de Viboral', caption:'Fachada y acceso'},
      {src:'assets/casa-carmen-viboral/02.webp', alt:'La casa vista desde la ladera', caption:'La casa sobre la ladera'},
      {src:'assets/casa-carmen-viboral/03.webp', alt:'Sala y cocina a doble altura con ventanales', caption:'Sala y cocina a doble altura'},
      {src:'assets/casa-carmen-viboral/04.webp', alt:'Habitación principal con ventana a la montaña', caption:'Habitación'},
      {src:'assets/casa-carmen-viboral/05.webp', alt:'Baño terminado con mueble de madera', caption:'Baño'},
      {src:'assets/casa-carmen-viboral/06.webp', alt:'Cuarto útil con claraboya', caption:'Cuarto con claraboya'},
      {src:'assets/casa-carmen-viboral/07.webp', alt:'Pasillo interior con ventana', caption:'Pasillo'},
      {src:'assets/casa-carmen-viboral/08.webp', alt:'Esquina exterior con vigas', caption:'Detalle de vigas'},
      {src:'assets/casa-carmen-viboral/09.webp', alt:'Sendero de grava junto a la casa', caption:'Sendero de grava'},
      {src:'assets/casa-carmen-viboral/10.webp', alt:'Lote cercado con vegetación', caption:'Parte del lote de 3.400 m²'},
      {src:'assets/casa-carmen-viboral/11.webp', alt:'Portón y entrada en concreto de la propiedad', caption:'Entrada con portón, en concreto'}
    ],
    detailsHeading:'Características informadas por el propietario',
    fullDetails:[
      ['Distribución','Sala y cocina a doble altura, dos habitaciones, dos baños, oficina, dos cuartos útiles (uno con claraboya), patio y espacio para chimenea. Unos 210 m²: 140 m² habitables y 65 m² de plancha.'],
      ['Construcción','Casa de aproximadamente 2 años, a doble altura.'],
      ['Estado','Baños y pisos terminados. Algunos espacios están en obra gris, para terminarlos al gusto del comprador.'],
      ['Lote','3.400 m² de tierra totalmente cercada (apta para mascotas), que linda con una quebrada natural, con zona plana lista para aprovechar.'],
      ['Agua','Dos fuentes de agua, según el propietario: el agua natural de la quebrada que nace en la reserva protegida DRMI Cerros de San Nicolás (sin costo, tomada de un tanque comunitario más arriba) y el agua del acueducto, tratada y potable. La quebrada es el lindero del lote.'],
      ['Entorno','Junto a la reserva natural protegida Cerros de San Nicolás, con caminatas hacia el cerro que atraen visitantes de lejos. El Carmen de Viboral es un pueblo con mucha cultura e historia, conocido por su tradición de fábricas de loza y de madera.'],
      ['Agua todo el año','Según el propietario, mientras otras veredas de El Carmen han tenido cortes de agua en épocas de sequía, esta propiedad mantiene el agua constante por su cercanía a la reserva, y el acueducto del sector es de los mejores del municipio.'],
      ['Vía de acceso','Según el propietario, la vía principal está pavimentada y queda a 2 minutos de la casa. Desde la vía principal hasta el lote hay un tramo corto destapado, con placa huella y algunas subidas; el propietario lo recorre todo el año en una camioneta tipo SUV. La entrada a la propiedad, con portón, está en concreto reforzado, así que los carros entran y salen sin problema.'],
      ['Parqueadero','Espacio para 7 u 8 carros dentro de la propiedad (el propietario ha recibido 7 en una reunión). Hoy hay un techo temporal y los diseños contemplan un parqueadero cubierto en hierro para 3 carros.'],
      ['Servicios','Gas de red, agua de acueducto, energía e internet de fibra óptica.'],
      ['Documentación','El propietario informa escritura al 100 %, licencias ante Planeación (incluida la continuación del segundo piso), estudio de suelos, topografía, planos arquitectónicos y pozo certificado, algo poco común en la zona. El comprador verifica la documentación dentro de su propia debida diligencia.'],
      ['Permuta','Se estudia recibir como parte de pago un apartamento, casa, casa finca, finca o lote de menor valor, solo 100 % legalizado (no proindivisos), sujeto a evaluación y aceptación del propietario.'],
      ['Precio','$850.000.000 COP. Las áreas y condiciones son informadas por el propietario y se reconfirman antes de coordinar una visita.']
    ],
    access:'Vereda cercana al casco urbano de El Carmen de Viboral, en el Oriente Antioqueño: unos 7 minutos al parque principal, 4 minutos a tiendas y supermercado, unos 40 minutos a Rionegro y unos 43 minutos a Llano Grande, según el propietario. La ubicación exacta y las indicaciones de ingreso se comparten al coordinar una visita.',
    details:false
  }),
  guarneCasa: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Casa campestre cerca del Aeropuerto JMC',
    location:'Guarne · Oriente Antioqueño, Colombia',
    price:'$2.100.000.000 COP',
    usd:'Antes $2.300.000.000 COP · ahora $2.100.000.000 COP. La equivalencia en USD se calculará con la tasa vigente el día de la consulta.',
    heroImage:GUARNE_CASA_HERO,
    heroAlt:'Fachada principal de la casa campestre en Guarne',
    ownerAuthorized:true,
    story:'A pocos minutos del Aeropuerto JMC, esta casa campestre combina espacios amplios, jardines consolidados y una distribución pensada para la vida familiar. Sus áreas sociales se integran con el deck y el entorno verde, mientras las alcobas conservan privacidad y vistas hacia el paisaje.',
    facts:['2.310 m² / 24.865 ft²','380 m² / 4.090 ft²','4','4','2 cubiertos','5 min aprox.'],
    labels:['Lote · 0,57 acres aprox.','Construcción','Habitaciones','Baños','Parqueaderos','Aeropuerto JMC'],
    uses:['Residencia permanente','Casa familiar','Segunda vivienda','Trabajo remoto'],
    detailsHeading:'Características informadas por la propietaria',
    fullDetails:[
      ['Distribución','Cuatro alcobas y cuatro baños completos. Tres alcobas cuentan con baño privado, vestier y balcón.'],
      ['Áreas sociales y de trabajo','Sala, comedor, cocina, estudio, sala de televisión o cine, deck, terraza y tres balcones.'],
      ['Áreas de servicio','Zona de ropas y cuarto útil. La propiedad cuenta con parqueadero cubierto para dos vehículos.'],
      ['Entorno y seguridad','Urbanización privada de baja densidad, con aproximadamente 20 lotes, portería 24 horas y monitoreo por cámaras, según la información suministrada.'],
      ['Energía y condición','Cuenta con paneles solares y se reporta en excelente estado, con pintura y detalles de mantenimiento recientes. Estrato 5.'],
      ['Disponibilidad y visitas','Actualmente ocupada por sus propietarios. Las visitas pueden coordinarse con cita previa.'],
      ['Administración','Cuota de administración informada: $680.000 COP mensuales. Se reconfirma antes de avanzar en una negociación.'],
      ['Información catastral reportada','La propietaria informa que existe un trámite catastral pendiente de confirmación. Este punto, junto con el impuesto predial y la situación urbanística, deberá ser revisado por el comprador dentro de su propia debida diligencia.'],
      ['Precio','Antes $2.300.000.000 COP, ahora $2.100.000.000 COP. La disponibilidad y las condiciones se reconfirman antes de coordinar una visita.'],
      ['Posibilidad de permuta','La propietaria consideraría como parte de pago un apartamento de hasta $700.000.000 COP, o dos apartamentos de características similares por un valor conjunto de hasta $1.400.000.000 COP. Sectores de interés: Ciudad del Río, Santa María de los Ángeles, Las Transversales, El Poblado, El Tesoro y Envigado. La valoración de los inmuebles, el saldo a pagar y cualquier propuesta concreta están sujetos a evaluación y aceptación expresa de la propietaria.']
    ],
    access:'Guarne, Oriente Antioqueño. La propietaria reporta un tiempo aproximado de cinco minutos hasta el Aeropuerto JMC. La dirección exacta, el nombre de la parcelación y las indicaciones de ingreso se comparten únicamente al coordinar una visita.',
    gallery:GUARNE_CASA_PHOTOS,
    details:false
  }),
  romeral: () => propertyPage({
    draft:'DISPONIBLE',
    name:'Finca con casa y apartamento independiente en Guarne',
    location:'Guarne, Antioquia',
    price:'$1.300.000.000 COP',
    usd:'La equivalencia en USD se calculará con la tasa vigente el día de la consulta.',
    heroImage:'assets/romeral/01-main-house-fountain.jpg',
    heroAlt:'Casa principal, fuente y jardines de la finca en Guarne',
    ownerAuthorized:true,
    story:'Una finca pensada para vivir y recibir familia, con casa principal, apartamento independiente y varios espacios sociales exteriores. Su ubicación permite mantenerse cerca de Guarne y del aeropuerto sin perder el ambiente rural.',
    facts:['1.762,43 m² / 18.971 ft²','433,01 m² / 4.661 ft²','5 en total','4 en total','Hasta 5','25 min aprox.'],
    labels:['Lote · 0,44 acres aprox.','Construcción','Habitaciones','Baños','Parqueaderos','Aeropuerto JMC'],
    uses:['Residencia permanente','Casa de descanso','Apartamento independiente','Alquiler temporal permitido — sin historial'],
    detailsHeading:'Características informadas de la propiedad',
    fullDetails:[
      ['Casa principal','163,65 m² / 1.762 ft² aprox. Tres alcobas, dos baños, biblioteca o sala de TV, cocina cerrada y corredores.'],
      ['Apartamento independiente','126,24 m² / 1.359 ft² aprox. Dos alcobas, dos baños y cocina propia.'],
      ['Zonas sociales','Kiosco con bar, kiosco de BBQ, sauna con ducha y baño, fuente y pérgola social.'],
      ['Servicios y seguridad','Wi‑Fi y sistema de cámaras. Sin cuota de administración reportada. La mayoría del mobiliario podría negociarse por un valor adicional.'],
      ['Opciones de pago','La propietaria contempla una permuta únicamente por un apartamento ubicado en Envigado. No se consideran propiedades en otros municipios. Toda propuesta está sujeta a evaluación y aceptación expresa de la propietaria.']
    ],
    access:'Aproximadamente 10 minutos de Guarne, 25 minutos del Aeropuerto JMC y 3 minutos caminando desde la Autopista Medellín–Bogotá. El tramo final se reporta destapado, plano y transitable sin vehículo 4x4.',
    gallery:[
      {src:'assets/romeral/01-main-house-fountain.jpg', alt:'Casa principal detrás de la fuente y los jardines', caption:'Casa principal y fuente'},
      {src:'assets/romeral/02-gardens-overview.jpg', alt:'Vista amplia de los jardines, la fuente y las construcciones', caption:'Jardines y entorno'},
      {src:'assets/romeral/03-main-house-rear.jpg', alt:'Fachada posterior de la casa principal y zona verde', caption:'Casa principal'},
      {src:'assets/romeral/04-main-house-side.jpg', alt:'Fachada lateral de la casa principal rodeada de jardines', caption:'Exterior de la casa'},
      {src:'assets/romeral/05-stone-fountain-garden.jpg', alt:'Jardín con fuente de piedra y vegetación', caption:'Fuente y jardín'},
      {src:'assets/romeral/06-social-pergola.jpg', alt:'Kiosco exterior rodeado de zona verde', caption:'Kiosco y zona social'},
      {src:'assets/romeral/07-bar-exterior.jpg', alt:'Entrada exterior del kiosco con bar', caption:'Kiosco con bar'},
      {src:'assets/romeral/08-bar-interior.jpg', alt:'Interior del kiosco con barra, televisión y mesa', caption:'Bar y espacio social'},
      {src:'assets/romeral/09-social-pavilion.jpg', alt:'Interior del kiosco con amplios ventanales y mobiliario', caption:'Zona social cubierta'},
      {src:'assets/romeral/10-dining-room.jpg', alt:'Comedor interior con salida hacia los jardines', caption:'Comedor'},
      {src:'assets/romeral/11-dining-area.jpg', alt:'Comedor bajo techo de madera', caption:'Área de comedor'},
      {src:'assets/romeral/12-covered-corridor-one.jpg', alt:'Corredor cubierto con vista hacia los jardines', caption:'Corredor exterior'},
      {src:'assets/romeral/13-covered-corridor-two.jpg', alt:'Corredor cubierto con plantas y bancas', caption:'Corredores de la casa'},
      {src:'assets/romeral/14-interior-access.jpg', alt:'Acceso desde el corredor hacia el comedor', caption:'Acceso al interior'},
      {src:'assets/romeral/15-kitchen-one.jpg', alt:'Cocina en madera con electrodomésticos', caption:'Cocina'},
      {src:'assets/romeral/16-kitchen-two.jpg', alt:'Vista adicional de la cocina y la despensa', caption:'Cocina y almacenamiento'},
      {src:'assets/romeral/17-independent-kitchen.jpg', alt:'Cocina secundaria con gabinetes de madera y ladrillo', caption:'Cocina independiente'},
      {src:'assets/romeral/18-bathroom.jpg', alt:'Baño con acabados en tonos neutros', caption:'Baño'},
      {src:'assets/romeral/19-independent-interior.jpg', alt:'Espacio interior con muros en ladrillo y techo de madera', caption:'Espacio interior independiente'},
      {src:'assets/romeral/20-interior-corridor.jpg', alt:'Corredor interior con lavamanos y acabados en madera', caption:'Área interior'}
    ],
    details:false
  }),
  lotes: () => propertyPage({
    draft:'BORRADOR · RECONFIRMAR DISPONIBILIDAD Y CONDICIONES',
    name:'Dos lotes en El Romeral',
    location:'Guarne, Antioquia',
    price:'Lote alto $250.000.000 COP · lote bajo $280.000.000 COP',
    usd:'Conversión aproximada a USD pendiente de tasa y fecha de publicación.',
    story:'Dos lotes contiguos para quien quiere crear un proyecto propio cerca de Guarne. Pueden contemplarse juntos o por separado, sujeto a disponibilidad y a la debida diligencia del comprador.',
    facts:['1.800 m² / 19.375 ft²','1.800 m² / 19.375 ft²','3.600 m² / 38.750 ft²','10 min aprox.','45 min aprox.','Proindiviso'],
    labels:['Lote bajo · 0,44 acres','Lote alto · 0,44 acres','Área combinada · 0,89 acres','Guarne','Envigado','Forma de propiedad reportada'],
    uses:['Proyecto residencial — sujeto a permisos','Proyecto familiar — sujeto a permisos'],
    fullDetails:[
      ['Lote bajo','Se reporta con permiso y disponibilidad de acueducto. Solicitar documentos y condiciones actualizadas antes de avanzar.'],
      ['Lote alto','El permiso se reporta pendiente. No presentar como lote listo para construir hasta contar con soporte actualizado.'],
      ['Forma de propiedad','Se ha informado una condición proindiviso. Michelle comunica esta información; el comprador debe realizar su propia debida diligencia legal, financiera y técnica.'],
      ['Precio y compra','Precio reportado: lote alto $250 millones COP y lote bajo $280 millones COP (se venden juntos o por separado). Reconfirmar disponibilidad y condiciones de separación antes de publicar.']
    ],
    access:'Aproximadamente 10 minutos de Guarne y 45 minutos de Envigado, según la información recibida. Confirmar ruta, estado de la vía y tiempos antes de publicar.',
    details:true
  })
};

function pageHero(title, text) { return `<section class="page-hero"><div class="container"><h1>${title}</h1><p class="lead">${text}</p></div></section>`; }

function propertyCards() { return [
  ['casa-spa-santa-elena.html','Casa campestre con spa privado en Santa Elena · $1.830 millones COP','Santa Elena · 320 m² · lote de 1.480 m² · 4 habitaciones · sauna, turco y jacuzzi · amoblada','assets/casa-spa-santa-elena/01.webp','Casa campestre de dos niveles en gris oscuro con ventanas de madera, parqueadero cubierto y jardín','Disponible · recibe apartamento'],
  ['casa-un-solo-nivel-envigado.html','Casa de un solo nivel en Envigado · $850 millones COP','Envigado · 153 m² · 3 habitaciones · 2 baños · parqueadero · sin escaleras','assets/casa-un-nivel-envigado/01.webp','Zona social de la casa de un solo nivel en Envigado','Disponible · negociable'],
  ['casa-vista-el-poblado.html','Casa con vista a la ciudad en El Poblado · $4.800 millones COP','El Poblado · 480 m² · lote de 1.800 m² · 5 habitaciones','assets/casa-vista-el-poblado/01.webp','Jacuzzi en el deck con vista a Medellín y a las montañas','Disponible · negociable'],
  ['finca-hotel-doradal.html','Finca hotel en Doradal · $2.500 millones COP','Doradal · 8 cuadras · 3 casas · piscina · a 1 km de la autopista','assets/finca-hotel-doradal/01.webp','Piscina con kiosko de palma en la finca hotel de Doradal','Disponible'],
  ['finca-un-nivel-rionegro.html','Finca nueva de un solo nivel en Rionegro · $1.700 millones COP','Rionegro · lote de 1.800 m² · casa de 200 m² · 3 habitaciones con baño · estudio','assets/finca-un-nivel-rionegro/01.webp?v=2','Casa de un nivel con dos decks sobre una ladera verde','Disponible'],
  ['finca-santa-elena.html','Finca en Santa Elena con 4 casas independientes · $3.000 millones COP','Santa Elena, Medellín · unos 5.000 m² · 4 casas · 3 de ellas ya arrendadas','assets/finca-santa-elena/01.webp','Entradas independientes de las casas en Santa Elena','Disponible'],
  ['finca-dos-casas-guarne.html','Finca con dos casas independientes en Guarne · $870 millones COP','Guarne · 2.400 m² · 2 casas · 5 habitaciones · galpón','assets/finca-dos-casas-guarne/01.webp','Vista aérea de las dos casas de la finca en Guarne','Disponible'],
  ['finca-vista-360-san-vicente.html','Finca con vista de 360° en San Vicente Ferrer · $787,5 millones COP','Oriente · 4.000 m² · casa de 220 m² · 2 alcobas · 2 baños','assets/finca-vista-360-san-vicente/01.webp','Casa de un piso en la cima de una colina con montañas al fondo','Disponible'],
  ['finca-san-vicente-guarne.html','Finca de 2 hectáreas entre Guarne y San Vicente · $2.200 millones COP','Oriente · 19.663 m² · casa de 2 pisos · 4 alcobas · 3 baños','assets/finca-san-vicente/08.webp','Vista aérea de la casa de la finca entre Guarne y San Vicente','Disponible · negociable'],
  ['lote-doradal.html','Lote de 2 hectáreas en Doradal · $1.007 millones COP','Doradal · 20.150 m² · cercado · a 10 min de Hacienda Nápoles','assets/lote-doradal/01.webp','Potrero verde con árboles grandes en el lote de Doradal','Disponible · negociable'],
  ['hotel-cabanas-san-luis.html','Hotel de cabañas en San Luis · $800 millones COP','San Luis · 2,5 ha · cabañas con jacuzzi · restaurante bar · río','assets/hotel-cabanas-san-luis/01.webp','Cabaña con piscina en medio del bosque en San Luis','Disponible · funcionando'],
  ['apartamento-rionegro.html','Apartamento en Rionegro · $535 millones COP','Rionegro · 65 m² · 3 alcobas · 2 baños · piso 11','assets/apartamento-rionegro/01.webp','Vista verde desde el balcón del apartamento en Rionegro','Disponible'],
  ['casa-campestre-el-carmen-de-viboral.html','Casa campestre en El Carmen de Viboral · $850 millones COP','El Carmen de Viboral · 210 m² · lote de 3.400 m² con quebrada','assets/casa-carmen-viboral/01.webp','Fachada de la casa campestre en El Carmen de Viboral','Disponible · se estudia permuta'],
  ['finca-guatape-vista-piedra.html','Finca con vista a la Piedra en Guatapé · $2.400 millones COP','Guatapé · más de 8.000 m² · 4 habitaciones · amoblada','assets/finca-guatape/01.webp','Deck de la finca con vista a la represa de Guatapé','Disponible'],
  ['finca-productiva-santuario.html','Finca productiva en Santuario · $1.500 millones COP','Santuario · 7 ha · nacimiento propio · granadilla','assets/finca-santuario-el-morro/01.webp','Casa de la finca entre cultivos en Santuario','Disponible'],
  ['lote-vista-embalse-el-penol.html','Lote con vista al embalse en El Peñol · $1.700 millones COP','El Peñol · 10.168 m² · acceso propio al embalse','assets/lote-penol-embalse/01.webp','Vista panorámica al embalse desde el lote en El Peñol','Disponible'],
  ['finca-vista-piedra-del-penol.html','Finca con vista a la Piedra del Peñol · $980 millones COP','El Peñol · 3.750 m² · 3 habitaciones · amoblada','assets/finca-penol/01.webp','Casa de la finca con corredor y vista a las montañas de El Peñol','Disponible'],
  ['apartamento-loma-de-los-bernal.html','Apartamento en Loma de los Bernal · $490 millones COP','Medellín · 57 m² · 2 habitaciones · 2 parqueaderos','assets/apartamento-loma-bernal/01.webp','Cocina integral abierta a la sala del apartamento en Loma de los Bernal','Disponible · negociable'],
  ['lotes-santuario.html','Lotes campestres en Santuario · desde $295 millones COP','Santuario · 7 lotes desde 3.928 m²','assets/lotes-santuario/foto-1.webp','Lote campestre con vista a las montañas en Santuario','Disponible'],
  ['local-billares-guarne.html','Local de billares · $750 millones COP','Guarne · 217 m² · a tres cuadras del parque principal','assets/billares-guarne/01-salon.webp','Salón de billares y barra del local en Guarne','Disponible · negociable'],
  // WITHDRAWN 12/16/2026: apartamento-sabaneta.html redirects to propiedades-colombia.html. Page data kept above as sabaneta500.
  ['lote-copacabana.html','Lote urbano en Copacabana · USD $2,600,000','Copacabana · 8.805 m² · Potencial residencial y comercial','assets/copacabana/photo-1.webp','Terreno abierto del lote urbano en Copacabana','Disponible'],
  ['apartaestudio-el-poblado.html','Apartaestudio amoblado · $697 millones COP','Lalinde · El Poblado · 1 habitación · 2 parqueaderos','assets/apartaestudio-lalinde/02.webp','Sala y cocina abierta del apartaestudio amoblado en El Poblado','Disponible'],
  ['penthouse-el-poblado.html','Penthouse de dos niveles en El Poblado · $1.790 millones COP','El Poblado, Medellín · Más de 270 m²','assets/poblado-penthouse/01_hero_staircase_city_view.jpg','Penthouse de dos niveles en El Poblado con escalera interior y vista urbana','Disponible · para reforma total'],
  // PAUSED 12/10/2026 (Michelle): Hotel campestre Guarne (La Escondida) off the site while the owner updates and changes the price. Restore from git history (commit 'Pause hotel Guarne').
  ['duplex-sabaneta.html','Dúplex en Aves María · $860 millones COP','Sabaneta · 114 m² · 3 habitaciones','assets/sabaneta/kitchen-horizontal-card.jpg','Cocina reformada del dúplex en Sabaneta','Disponible'],
  ['finca-bonilla.html','Finca en El Peñol','El Peñol, Oriente antioqueño','assets/bonilla/hero-exterior.jpg','Vista exterior de la finca en El Peñol','Disponible'],
  ['finca-casa-apartamento-guarne.html','Finca con casa y apartamento independiente en Guarne','Guarne · Antioquia','assets/romeral/01-main-house-fountain.jpg','Casa principal, fuente y jardines de la finca en Guarne','Disponible'],
  ['casa-campestre-la-estrella.html','Casa campestre La Estrella','La Estrella · Antioquia',ESTRELLA_HERO,'Fachada y terraza de la casa campestre en La Estrella','Disponible'],
  ['casa-campestre-guarne.html','Casa campestre cerca del Aeropuerto JMC · $2.100 millones COP','Guarne · 2.310 m² · casa de 380 m² · 4 habitaciones · 4 baños',GUARNE_CASA_HERO,'Fachada principal de la casa campestre en Guarne','Disponible · antes $2.300 millones']
].map(([url,name,place,image,alt,status]) => `<a class="property-card" href="${url}">${image ? `<div class="card-media property-image"><img src="${image}" alt="${alt}" loading="lazy"></div>` : `<div class="card-media photo-placeholder"><span>${name}<br>${place}</span></div>`}<div class="card-copy"><div class="meta">${status} · ${place}</div><h3>${name}</h3><span class="link-arrow">Ver página →</span></div></a>`).join(''); }

function buyerNeedCard({ number, title, location, budget, facts }) { return `
  <article class="buyer-card">
    <div class="buyer-card-head"><span class="buyer-number">${number}</span><span class="buyer-status">Búsqueda activa</span></div>
    <h3>${title}</h3>
    <p class="buyer-location">${location}</p>
    <p class="buyer-budget">${budget}</p>
    <ul>${facts.map(fact => `<li>${fact}</li>`).join('')}</ul>
  </article>`; }

// FAQ block on every listing page. Default answers below; per-page exceptions in FAQ_BY_PAGE (keyed by data-page). No rates or bank rules here.
const FAQ_PERMUTA_SI = 'En esta propiedad sí se estudia. Lo que se recibe está explicado en esta misma página. Cada propuesta se revisa con la parte propietaria antes de avanzar.';
const FAQ_CONTADO = 'Esta propiedad se vende de contado.';
const FAQ_BY_PAGE = {
  casaVistaPoblado:{permuta:FAQ_PERMUTA_SI}, estrella:{permuta:FAQ_PERMUTA_SI}, guarneCasa:{permuta:FAQ_PERMUTA_SI}, romeral:{permuta:FAQ_PERMUTA_SI},
  fincaSantaElena:{permuta:FAQ_PERMUTA_SI}, loteDoradal:{permuta:FAQ_PERMUTA_SI}, fincaGuatape:{permuta:FAQ_PERMUTA_SI}, fincaPenol:{permuta:FAQ_PERMUTA_SI}, carmenViboral:{permuta:FAQ_PERMUTA_SI},
  casaSpaSantaElena:{credito:FAQ_CONTADO, permuta:FAQ_PERMUTA_SI},
  fincaUnNivelRionegro:{credito:null},
  casaUnNivelEnvigado:{permuta:'En esta propiedad no se recibe permuta.'},
  fincaVista360SanVicente:{credito:FAQ_CONTADO, permuta:FAQ_CONTADO}, hotelSanLuis:{credito:FAQ_CONTADO, permuta:FAQ_CONTADO},
  rionegroApto:{credito:'Este apartamento tiene condiciones de compra propias. Están explicadas en esta página, en «Forma de compra».'},
  copacabana:{credito:'Las condiciones de pago de este lote se conversan por WhatsApp o en una llamada corta.'}
};
function propertyFaq(p) {
  const own = FAQ_BY_PAGE[document.body.dataset.page] || {};
  const items = [
    ['¿Se puede comprar con crédito o financiación?', own.credito !== undefined ? own.credito : 'Depende de la propiedad y del banco. Lo mejor es empezar por la preaprobación con su banco. Con ese dato revisamos juntos si esta propiedad le sirve.'],
    ['¿Reciben otra propiedad como parte de pago (permuta)?', own.permuta || 'Algunos dueños la consideran y se revisa caso por caso. Cuénteme por WhatsApp qué propiedad tiene, en qué municipio está y en cuánto la valora.'],
    ['¿Me puede enviar más fotos o el video completo?', p.videos?.length ? 'Sí. El video está en esta página, en la sección «Recorrido», y las fotos en la galería. Si quiere ver algo más, escríbame por WhatsApp.' : 'Sí. Las fotos están en la galería de esta página. Escríbame por WhatsApp y le envío lo que tenga disponible.'],
    ['¿Dónde queda exactamente?', 'Aquí aparece la zona general. La ubicación exacta se comparte después de una llamada corta y con la visita agendada. Si compra desde el exterior, primero revisamos la prueba de fondos.']
  ].filter(([,a])=>a);
  return `<section class="section white"><div class="container"><p class="eyebrow">Preguntas frecuentes</p><h2>Lo que más nos preguntan</h2><div class="detail-grid">${items.map(([q,a])=>`<article><h3>${q}</h3><p>${a}</p></article>`).join('')}</div></div></section>`;
}

function propertyPage(p) {
  const labels = p.labels || ['Lote','Construcción','Habitaciones','Baños','Parqueo / acceso','Ubicación'];
  const detailItems = p.fullDetails || [
    ['Distribución y construcción','[Materiales, antigüedad, niveles, espacios y estado de conservación.]'],
    ['Servicios y condiciones','[Agua, energía, saneamiento, internet, administración y costos conocidos.]'],
    ['Documentación','[Matrícula, tradición, gravámenes, impuestos, uso del suelo y documentos disponibles.]'],
    ['Disponibilidad','[Disponibilidad, condiciones de visita y fecha de última verificación.]']
  ];
  const propertyMessage = `Hola, Michelle. Me interesa recibir información sobre ${p.name}.`;
  const propertyWhatsApp = whatsappLink(propertyMessage);
  const heroMedia = p.heroImage
    ? `<div class="hero-photo property-image"><img src="${p.heroImage}" alt="${p.heroAlt || p.name}" fetchpriority="high"></div>`
    : `<div class="hero-photo photo-placeholder"><span>${p.name}<br>${p.location}</span></div>`;
  const videoSection = p.videos?.length
    ? `<div class="video-grid">${p.videos.map(video => `<figure class="video-card"><video controls playsinline preload="metadata"${video.poster ? ` poster="${video.poster}"` : ''}><source src="${video.src}" type="video/mp4">Su navegador no puede reproducir este video.</video><figcaption>${video.title}</figcaption></figure>`).join('')}</div>`
    : '<div class="media-placeholder" style="margin-top:32px"><div><strong>Recorrido disponible al solicitar información</strong><span>Escríbame por WhatsApp para conocer la propiedad y coordinar una visita.</span></div></div>';
  const gallerySection = p.gallery?.length
    ? `<div class="property-gallery">${p.gallery.map(image => `<figure class="gallery-item"><img src="${image.src}" alt="${image.alt}" loading="lazy"><figcaption>${image.caption}</figcaption></figure>`).join('')}</div>`
    : '<div class="gallery-grid"><div class="photo-placeholder"><span>Casa principal y jardines</span></div><div class="photo-placeholder"><span>Espacios sociales</span></div><div class="photo-placeholder"><span>Apartamento independiente</span></div></div><p class="small muted" style="margin-top:14px">Solicite por WhatsApp la galería completa y la información para coordinar una visita.</p>';
  return `
  <section class="property-hero">${heroMedia}<div class="hero-details"><span class="draft-badge">${p.draft}</span><p class="eyebrow">Propiedad en Colombia</p><h1>${p.name}</h1><p class="location">${p.location}</p><p class="price">${p.price}</p><p class="small muted">${p.usd}</p><div class="btn-row"><a class="btn" href="${propertyWhatsApp}" target="_blank" rel="noopener">Solicitar información por WhatsApp</a></div></div></section>
  ${p.ownerAuthorized ? `<section class="owner-direct"><div class="container owner-direct-grid"><div><p class="eyebrow">Nuestro compromiso</p><h2>Visitada personalmente.<br>Autorizada directamente.</h2></div><div><p class="lead">Antes de promocionar una propiedad, nuestro equipo local la visita personalmente, conoce sus espacios y confirma directamente con el propietario la autorización para presentarla. No trabajamos a través de cadenas de intermediarios.</p><p class="small">Así ofrecemos información proveniente de una fuente directa y una presentación basada en una visita real. Esta revisión comercial no reemplaza la debida diligencia legal, financiera y técnica que corresponde al comprador.</p></div></div></section>` : ''}
  <section class="section white"><div class="container"><p class="eyebrow">Datos esenciales</p><div class="facts">${p.facts.map((f,i)=>`<div class="fact"><strong>${f}</strong><span>${labels[i]}</span></div>`).join('')}</div></div></section>
  <section class="section"><div class="narrow"><p class="eyebrow">La propiedad</p><h2>${p.storyHeading || 'Un lugar para imaginar con información real.'}</h2><div class="rule"></div><p class="lead">${p.story}</p></div></section>
  ${p.hideRecorrido ? '' : `<section class="section white"><div class="container"><p class="eyebrow">Recorrido</p><h2>${p.recorridoHeading || 'El entorno y la entrada'}</h2>${videoSection}</div></section>`}
  <section class="section"><div class="container"><p class="eyebrow">Galería</p><h2>La propiedad, espacio por espacio</h2>${gallerySection}</div></section>
  <section class="section white"><div class="container"><p class="eyebrow">Información completa</p><h2>${p.detailsHeading || 'Lo que se sabe y lo que todavía debe verificarse'}</h2><div class="detail-grid">${detailItems.map(([title,body])=>`<article><h3>${title}</h3><p${body.startsWith('[') ? ' class="missing"' : ''}>${body}</p></article>`).join('')}</div></div></section>
  <section class="section"><div class="container split"><div><p class="eyebrow">Ubicación y acceso</p>${p.accessHeading === '' ? '' : `<h2>${p.accessHeading || 'Contexto útil, sin exponer la dirección.'}</h2>`}</div><div><p${p.access ? '' : ' class="missing"'}>${p.access || '[Municipio, vereda o sector general; tiempos aproximados; tipo y estado de la vía.]'}</p><p class="small muted">La dirección exacta, el número de puerta y los datos del propietario no se publican.</p></div></div></section>
  ${p.hideUses ? '' : `<section class="section white"><div class="container"><p class="eyebrow">Usos posibles</p><h2>Según la información confirmada</h2><div class="uses">${p.uses.map(u=>`<span class="use">${u}</span>`).join('')}</div></div></section>`}
  ${propertyFaq(p)}
  <section id="contacto-propiedad" class="section forest"><div class="container split"><div><p class="eyebrow" style="color:#d9b594">Siguiente paso</p><h2>¿Quiere conocer más?</h2><p>Escríbame para recibir la ficha confirmada o coordinar una conversación sobre esta propiedad.</p></div><div><div class="btn-row"><a class="btn light" href="${propertyWhatsApp}" target="_blank" rel="noopener">Solicitar información por WhatsApp</a><a class="btn light" href="${GOOGLE_FORM_URL}" target="_blank" rel="noopener">Agendar una llamada o visita</a></div><p class="small" style="margin-top:16px">El mensaje de WhatsApp identificará automáticamente esta propiedad. El formulario permite compartir su presupuesto, plazo y método de contacto preferido.</p></div></div></section>
  <section class="section"><div class="narrow"><div class="disclosure">La información de esta propiedad ha sido suministrada por su propietario o representante y puede estar sujeta a cambios. El comprador deberá realizar su propia debida diligencia legal, financiera y técnica antes de tomar una decisión de compra.</div>${p.details ? templateChecklist() : ''}</div></section>
  `; }

function templateChecklist() { return `<div style="margin-top:54px"><p class="eyebrow">Control antes de publicar</p><h2>Lista de verificación</h2><div class="process"><article><h3>Autorización</h3><p>Autorización de promoción confirmada por escrito.</p></article><article><h3>Hechos</h3><p>Precio, áreas, distribución, servicios, ubicación general y disponibilidad verificados.</p></article><article><h3>Documentos</h3><p>Propiedad o representación, impuestos y documentos disponibles revisados o claramente señalados como pendientes.</p></article><article><h3>Medios</h3><p>Fotografías y video autorizados, ordenados, comprimidos y sin datos privados visibles.</p></article><article><h3>Contacto</h3><p>WhatsApp con mensaje prellenado, Google Form y hoja de respuestas probados desde un teléfono.</p></article><article><h3>Revisión final</h3><p>Ortografía, enlaces, conversión de moneda fechada, visualización móvil y última confirmación del propietario.</p></article></div></div>`; }

function shell(content) { return `
  <div class="topbar"><div class="container"><span>Texas · Antioquia</span><span>Una conversación clara antes de cada decisión</span></div></div>
  <header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html"><img class="brand-logo" src="assets/brand/michelle-jaramillo-logo.png" alt="Michelle Jaramillo"><span class="brand-sector">Real Estate</span></a><button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">☰</button><nav class="nav-links"><a href="index.html">Inicio</a><a href="propiedades-colombia.html">Colombia</a><a href="propiedades-que-buscamos.html">Qué buscamos</a><a href="bienes-raices-texas.html">Texas</a><a href="sobre-michelle.html">Sobre Michelle</a><a href="contacto.html">Contacto</a></nav></div></header>
  <main>${content}</main>
  <aside class="trec-notices" aria-label="Avisos regulatorios de Texas"><div class="container"><strong>Avisos regulatorios de Texas</strong><div><a href="assets/legal/Michelle_Jaramillo_IABS_2026.pdf" target="_blank" rel="noopener">TREC Information About Brokerage Services</a><a href="https://www.trec.texas.gov/sites/default/files/pdf-forms/CN%201-5_0.pdf" target="_blank" rel="noopener">Texas Real Estate Commission Consumer Protection Notice</a></div></div></aside>
  <footer class="site-footer"><div class="container"><div class="footer-grid"><div><div class="footer-logo-wrap"><img class="footer-logo" src="assets/brand/michelle-jaramillo-logo.png" alt="Michelle Jaramillo"><span class="footer-brand-sector">Real Estate</span></div><h3>Bienes raíces entre Texas y Colombia.</h3><p class="small">Acompañamiento personal para explorar el lugar donde puede comenzar su próximo capítulo.</p></div><div><strong>Explorar</strong><p class="small"><a href="propiedades-colombia.html">Propiedades en Colombia</a><br><a href="propiedades-que-buscamos.html">Propiedades que buscamos</a><br><a href="bienes-raices-texas.html">Bienes raíces en Texas</a><br><a href="sobre-michelle.html">Sobre Michelle</a></p></div><div><strong>Contacto</strong><p class="small"><a href="${GENERAL_WHATSAPP}" target="_blank" rel="noopener">WhatsApp · +1 (704) 488-1409</a><br><a href="mailto:${EMAIL_ADDRESS}">${EMAIL_ADDRESS}</a><br><a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">Instagram · @jaramillorealestate</a><br><a href="${FACEBOOK_URL}" target="_blank" rel="noopener">Facebook · Jaramillo Real Estate</a></p></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Michelle Jaramillo · Jaramillo Real Estate</span><span>Información sujeta a verificación.</span></div></div></footer>
  <a class="floating-wa" href="${GENERAL_WHATSAPP}" target="_blank" rel="noopener" aria-label="Contactar a Michelle por WhatsApp">WhatsApp · contacto</a>`; }

const page = document.body.dataset.page || 'home';
document.getElementById('app').innerHTML = shell((pages[page] || pages.home)());
if (/^#lote-\d$/.test(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView();
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => { const open = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '×' : '☰'; });

// Origen de la visita (UTM): se guarda durante la sesión, se añade a los eventos del Pixel
// y a los mensajes de WhatsApp como una referencia corta, p. ej. "Ref: ig-dm-guarne".
const JRE_REF = (function(){
  const keys=['utm_source','utm_medium','utm_campaign','utm_content'];
  let params={};
  try { const q=new URLSearchParams(location.search); keys.forEach(k=>{ const v=q.get(k); if(v) params[k]=v.slice(0,60); }); } catch(e) {}
  try {
    if(Object.keys(params).length) sessionStorage.setItem('jre_ref', JSON.stringify(params));
    else params = JSON.parse(sessionStorage.getItem('jre_ref')||'{}') || {};
  } catch(e) {}
  const short={instagram:'ig',facebook:'fb',tiktok:'tt',whatsapp:'wa'};
  const parts=[short[params.utm_source]||params.utm_source, params.utm_medium, params.utm_campaign, params.utm_content].filter(Boolean);
  const code=parts.join('-').toLowerCase().replace(/[^a-z0-9áéíóúñ_-]/g,'');
  return {params, code};
})();
(function(){
  if(!JRE_REF.code) return;
  document.querySelectorAll('a[href*="wa.me"]').forEach(a=>{
    try { const u=new URL(a.href); const t=u.searchParams.get('text')||''; if(t.includes('Ref: ')) return;
      a.href=`${u.origin}${u.pathname}?text=${encodeURIComponent(`${t}\n\nRef: ${JRE_REF.code}`)}`; } catch(e) {}
  });
})();

// Meta Pixel events
(function(){ if(!window.fbq) return; const p=document.body.dataset.page||'home'; const prop=document.querySelector('.property-hero h1');
 if(prop) fbq('track','ViewContent',Object.assign({content_name:prop.textContent.trim(),content_category:'Propiedad',content_ids:[p]},JRE_REF.params));
 document.addEventListener('click',e=>{const a=e.target.closest('a'); if(!a) return; const h=a.href||'';
  if(h.includes('wa.me')) fbq('track','Contact',Object.assign({content_name:prop?prop.textContent.trim():p,method:'WhatsApp'},JRE_REF.params));
  else if(h.includes('docs.google.com/forms')) fbq('track','Lead',{content_name:prop?prop.textContent.trim():p,method:'Formulario'});
 });})();
