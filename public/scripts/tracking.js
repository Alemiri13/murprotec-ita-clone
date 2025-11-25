// Script di tracking GCLID/UTM con gestione GDPR
const SUBDOMINIOS_EXCLUIDOS = ['llamadas']; 

function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

const gclid_original = getParameterByName('gclid');
const utm_source_original = getParameterByName('utm_source');
const utm_medium_original = getParameterByName('utm_medium');
const utm_campaign_original = getParameterByName('utm_campaign');
const utm_content_original = getParameterByName('utm_content');
const utm_campaignid_original = getParameterByName('utm_campaignid');
const utm_network_original = getParameterByName('utm_network');

const session_cid = Math.random().toString(36).substr(2, 5) +
                    Math.random().toString(36).substr(2, 5);

console.log("CID de sesión generado:", session_cid); 

const input_cid = document.querySelector("[name='valor_cid']");
const input_campaign_name = document.querySelector("[name='utmccn']");
const input_source = document.querySelector("[name='utm_source']");
const input_medium = document.querySelector("[name='utm_medium']");
const input_campaign = document.querySelector("[name='utm_campaign']");
const input_content = document.querySelector("[name='utm_content']");
const input_campaignid = document.querySelector("[name='utm_campaignid']");
const input_network = document.querySelector("[name='utm_network']");
const input_comentarios = document.querySelector("[name='comentarios']");

function hasMarketingConsent() {
    return typeof Cookiebot !== 'undefined' && Cookiebot.consent.marketing;
}

function setValueIfExists(element, value) {
    if (element && value) { 
        element.value = value;
        return true;
    }
    if (element) {
        element.value = '';
    }
    return false;
}

function isSubdomainExcluded() {
    const hostnameParts = window.location.hostname.split('.');
    const subdomain = hostnameParts.length > 2 
        ? hostnameParts.filter(part => part !== 'www')[0] 
        : null;
        
    return subdomain && SUBDOMINIOS_EXCLUIDOS.includes(subdomain);
}

function applyTrackingLogic() {
    const consentGranted = hasMarketingConsent();
    const useGclid = gclid_original && consentGranted;
    const excluded = isSubdomainExcluded();

    console.log(`Ejecutando lógica. Excluido: ${excluded ? 'Sí' : 'No'}. GCLID: ${gclid_original ? 'Sí' : 'No'}, Consentimiento Marketing: ${consentGranted ? 'Sí' : 'No'}.`);

    let default_utm_campaign = utm_campaign_original || '';
    let default_utm_content = utm_content_original || '';
    let source_to_use = utm_source_original;
    let medium_to_use = utm_medium_original;
    let cid_to_use = session_cid;

    const noTrackingParams = !gclid_original && !utm_source_original && !utm_medium_original;

    if (!excluded && useGclid) {
        cid_to_use = gclid_original;
        source_to_use = 'google';
        medium_to_use = 'cpc';
        console.log('-> Uso GCLID (no excluido).');
    } 
    else if (!excluded && noTrackingParams) {
        source_to_use = 'google';
        medium_to_use = 'cpc';
        console.log('-> FALLBACK: No hay parámetros de seguimiento. Forzando a google/cpc.');

        if (!utm_campaign_original) {
            default_utm_campaign = session_cid;
        }
        if (!utm_content_original) {
            default_utm_content = session_cid;
        }
    }
    else {
        source_to_use = utm_source_original;
        medium_to_use = utm_medium_original;

        if (!utm_campaign_original) {
            default_utm_campaign = session_cid;
        }
        if (!utm_content_original) {
            default_utm_content = session_cid;
        }
        console.log(`-> Uso CID único y UTMs originales.`);
    }

    setValueIfExists(input_cid, cid_to_use);
    setValueIfExists(input_campaignid, cid_to_use);
    setValueIfExists(input_source, source_to_use);
    setValueIfExists(input_medium, medium_to_use);
    setValueIfExists(input_network, utm_network_original);
    setValueIfExists(input_campaign, default_utm_campaign);
    setValueIfExists(input_campaign_name, default_utm_campaign);
    setValueIfExists(input_content, default_utm_content);

    if (input_comentarios && input_source && input_medium) {
        const sourceValue = input_source.value || 'N/A';
        const mediumValue = input_medium.value || 'N/A';
        let currentComment = input_comentarios.value || '';
        currentComment = currentComment.replace(/ Fuente\/medio:[^ ]+/, '').trim(); 
        
        input_comentarios.value = `${currentComment} Fuente/medio:${sourceValue}/${mediumValue}`;
    }

    const d = new Date();
    d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    const cookieValue = cid_to_use;
    document.cookie = `stella_cid=${cookieValue};${expires};path=/;SameSite=Lax`;

    if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
            'event': 'trackingDataApplied',
            'client_id': cookieValue,
            'source': input_source ? input_source.value : '',
            'medium': input_medium ? input_medium.value : '',
            'campaign': input_campaign ? input_campaign.value : ''
        });
    }
}

document.addEventListener("DOMContentLoaded", applyTrackingLogic);

if (typeof Cookiebot !== 'undefined') {
    if (Cookiebot.consent.marketing !== undefined) {
        document.addEventListener("DOMContentLoaded", applyTrackingLogic);
    }
    window.addEventListener('CookiebotOnAccept', applyTrackingLogic);
    window.addEventListener('CookiebotOnDecline', applyTrackingLogic);
}
