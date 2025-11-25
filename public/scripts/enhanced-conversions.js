// Conversioni Migliorate Google Ads con SHA256 hash
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

function handleEnhancedConversions(form) {
    const hasMarketingConsent = window.Cookiebot && Cookiebot.consent.marketing;
    if (!hasMarketingConsent) {
        console.warn('Cookiebot: Consentimiento de marketing no concedido.');
        return;
    }

    const email = form.email ? form.email.value.trim().toLowerCase() : '';
    const phone_number = form.telefono ? form.telefono.value.replace(/[^0-9]/g, '') : '';
    const first_name = form.nombre ? form.nombre.value.trim().toLowerCase() : '';
    const last_name = form.apellidos ? form.apellidos.value.trim().toLowerCase() : '';
    const zip = form.zip ? form.zip.value.trim() : '';
    const country = 'es';

    Promise.all([
        email ? sha256(email) : Promise.resolve(null),
        phone_number ? sha256(phone_number) : Promise.resolve(null),
        first_name ? sha256(first_name) : Promise.resolve(null),
        last_name ? sha256(last_name) : Promise.resolve(null)
    ]).then(([hashed_email, hashed_phone, hashed_first_name, hashed_last_name]) => {
        const enhancedConversionData = {};

        if (hashed_email) enhancedConversionData.email = hashed_email;
        if (hashed_phone) enhancedConversionData.phone_number = hashed_phone;
        if (hashed_first_name || hashed_last_name) {
            enhancedConversionData.name = {};
            if (hashed_first_name) enhancedConversionData.name.first = hashed_first_name;
            if (hashed_last_name) enhancedConversionData.name.last = hashed_last_name;
        }

        if (zip || country) {
            enhancedConversionData.address = {};
            if (zip) enhancedConversionData.address.postal_code = zip;
            if (country) enhancedConversionData.address.country = country;
        }

        if (Object.keys(enhancedConversionData).length > 0) {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                'event': 'enhanced_conversion_data_ready',
                'enhanced_conversion_data': enhancedConversionData
            });
            console.log('Datos de Conversiones Mejoradas enviados:', enhancedConversionData);
        }
    }).catch(error => {
        console.error('Error durante el hasheo:', error);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const formElement = document.querySelector('form.formulario');
    if (formElement) {
        formElement.addEventListener('submit', function(e) {
            handleEnhancedConversions(this);
        });
    }
});
