// Datos personales del sitio. Edita aquí y se actualizan en todas las páginas.
export const perfil = {
  nombre: 'Luis Garzón',
  rol: 'UX Writer & Content Designer',
  // Deja en blanco lo que no quieras mostrar; el enlace se oculta solo.
  email: '',
  linkedin: '',
  cv: '',
  // Número con indicativo del país, por ejemplo: '+57 300 000 0000'.
  whatsapp: '+57 316 829 01 86',
  // Clave de acceso de Web3Forms (web3forms.com). Sin ella, el formulario no envía.
  web3forms: '70d3779f-4f92-438f-9b25-2af76c526ad6',
};

/** Enlace de WhatsApp con un mensaje inicial ya escrito. */
export const whatsappUrl = perfil.whatsapp
  ? `https://wa.me/${perfil.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hola, Luis. Vi tu portafolio y me gustaría hablar contigo sobre una oportunidad.')}`
  : '';

/** Construye una ruta interna respetando la `base` del sitio. */
export const url = (ruta = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${ruta.replace(/^\//, '')}`;
