import DOMPurify from 'dompurify';

/**
 * Sanitize HTML content using DOMPurify.
 * 
 * Only allows safe inline formatting tags and a limited set of attributes.
 * Blocks javascript: URIs, event handlers, and all other dangerous patterns.
 * 
 * Replaces the previous custom regex-based sanitizer which had bypasses
 * (e.g., javascript: in href, no closing tag handling, style injection).
 * 
 * @param {string} input - The HTML string to sanitize.
 * @returns {string} Sanitized HTML string.
 */
function escapeHTML(input) {
    if (!input || typeof input !== 'string') {
        return '';
    }

    return DOMPurify.sanitize(input, {
        ALLOWED_TAGS: ['b', 'strong', 'i', 'em', 'span', 'a', 'br'],
        ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
        ALLOW_DATA_ATTR: false,
    });
}

export default escapeHTML;