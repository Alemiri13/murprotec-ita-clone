// Virtual Pageview per GTM
const FORM_SELECTOR = '.formulario'; 
const VIRTUAL_URL = '/gracias-landing'; 

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector(FORM_SELECTOR);

    if (form) {
        form.addEventListener('submit', function(event) {
            window.history.pushState(null, null, VIRTUAL_URL);
            
            console.log("URL Virtual generata:", VIRTUAL_URL);

            if (typeof dataLayer !== 'undefined') {
                dataLayer.push({
                    'event': 'virtual_page_view',
                    'page_path': VIRTUAL_URL,
                    'page_title': 'Formulario Enviado - Gracias'
                });
                console.log("Evento 'virtual_page_view' inviato a dataLayer.");
            }

            form.removeEventListener('submit', arguments.callee);
        });
    }
});
