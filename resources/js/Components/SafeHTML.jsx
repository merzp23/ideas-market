import DOMPurify from 'isomorphic-dompurify';

/**
 * SafeHTML Component
 * Safely renders HTML content with DOMPurify sanitization
 * Auto-detects if content is HTML or plain text
 * 
 * @param {string} content - HTML or plain text content
 * @param {string} className - Additional CSS classes
 * @param {string} fallback - Fallback text if content is empty
 */
export default function SafeHTML({ content, className = '', fallback = 'Không có nội dung' }) {
    if (!content || content.trim() === '') {
        return (
            <p className={`text-slate-400 italic ${className}`}>
                {fallback}
            </p>
        );
    }

    // Check if content contains HTML tags
    const isHTML = /<[^>]+>/g.test(content);

    // If it's plain text, render normally with preserved whitespace
    if (!isHTML) {
        return (
            <p className={`whitespace-pre-line ${className}`}>
                {content}
            </p>
        );
    }

    // Sanitize HTML to prevent XSS attacks
    const sanitizedHTML = DOMPurify.sanitize(content, {
        ALLOWED_TAGS: [
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'p', 'br', 'strong', 'em', 'u', 's',
            'ul', 'ol', 'li',
            'a', 'span', 'div',
            'blockquote', 'code', 'pre'
        ],
        ALLOWED_ATTR: [
            'href', 'target', 'rel',
            'class', 'id',
            'style' // Be careful with inline styles
        ],
        ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
    });

    return (
        <div
            className={`prose prose-sm max-w-none ${className}`}
            dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
        />
    );
}
