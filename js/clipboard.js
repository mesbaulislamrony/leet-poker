export async function copyToClipboard(text) {
    if (!text) {
        return;
    }

    await navigator.clipboard.writeText(text);
}
