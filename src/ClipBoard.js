import { useState } from "react";

const ClipBoard = ({ shortcode }) => {
    const [hasCopied, setHasCopied] = useState(false);

    const handleCopy = async () => {
        try {
            // ✅ Check if running in browser & clipboard API is supported
            if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(shortcode);
            } else {
                // 🪄 Fallback for older browsers or insecure contexts
                const textarea = document.createElement("textarea");
                textarea.value = shortcode;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand("copy");
                document.body.removeChild(textarea);
            }

            setHasCopied(true);
            setTimeout(() => setHasCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <section className="clipBoard">
            <div className="clipBtnWrapper">
                <p>
                    Copy this shortcode and paste it into your post, page, or text widget
                    content
                </p>
                <button onClick={handleCopy}>
                    {hasCopied ? "Copied Shortcode!" : shortcode}
                </button>
            </div>
        </section>
    );
};

export default ClipBoard;
