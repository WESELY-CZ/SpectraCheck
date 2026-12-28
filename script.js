const bgInput = document.querySelector(".color-bg");
const txtInput = document.querySelector(".color-txt");
const resetBtn = document.querySelector(".reset");
const ratioEl = document.querySelector(".contrast-ratio");
const verdictEl = document.querySelector(".verdict");
const recEl = document.querySelector(".recommended-txt");

const candidates = [
    "#000000",
    "#FFFFFF",
    "#111827",
    "#F8FAFC",
    "#0F172A",
    "#FEF9C3"
];

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
}

function getLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((value) => {
        const c = value / 255;
        return c <= 0.03928
            ? c / 12.92
            :Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getConstrastRatio(hex1, hex2) {
    const lum1 = getLuminance(hex1);
    const lum2 = getLuminance(hex2);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);

    return (lighter + 0.05) / (darker + 0.05);
}

function getBestColor(bgColor){
    let bestColor = candidates[0];
    let bestRatio = 0;

    for (const color of candidates){
        const ratio = getConstrastRatio(bgColor, color);
        if (ratio > bestRatio){
            bestRatio = ratio;
            bestColor = color;
        }
    }
    return {color: bestColor, ratio: bestRatio};
}
function updatePreview() {
    const bgColor= bgInput.value;
    const txtColor = txtInput.value;

    document.body.style.backgroundColor = bgColor;
    document.body.style.color = txtColor;

    const ratio = getConstrastRatio(bgColor, txtColor);
    ratioEl.textContent = `Ratio: ${ratio.toFixed(2)}:1`;

    if (ratio >=7){
        verdictEl.textContent = "Recomended (AAA)";
    } else if (ratio >= 4.5){
        verdictEl.textContent = "Recomended (AA)";
    } else if (ratio >= 3){
        verdictEl.textContent = "Only for large text";
    } else {
        verdictEl.textContent = "Not recommended";
    }

    const best = getBestColor(bgColor);
    recEl.textContent = `Recommended color for text: ${best.color} (${best.ratio.toFixed(2)}:1)`;
}
bgInput.addEventListener("input", updatePreview);
txtInput.addEventListener("input", updatePreview);

resetBtn.addEventListener("click", () => {
    bgInput.value = "#FFFFFF";
    txtInput.value = "#000000";
    updatePreview();
});

updatePreview();

