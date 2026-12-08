const pi = 3.14159265358979323846;

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutQuad = (t) => clamp(Math.fround(Math.pow(t, 1.0 / 2.0)), 0, 1);

function createSvgElement(path, width, height, className) {
    const svgNamespace     = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNamespace, "svg");

    svg.classList.add(className);
    svg.setAttribute("width", `${width}`);
    svg.setAttribute("height", `${height}`);
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("fill", "none");
    svg.innerHTML = path;

    return svg;
}

function hsvToHsl(hue, saturation, value) {
    const lightness = value * (1 - saturation / 2);
    const hslSaturation = lightness === 0 || lightness === 1
        ? 0
        : (value - lightness) / Math.min(lightness, 1 - lightness);

    return {
        h: hue,
        s: hslSaturation * 100,
        l: lightness * 100
    };
}

function rgbToHsv(red, green, blue) {
    const redUnit   = red   / 255;
    const greenUnit = green / 255;
    const blueUnit  = blue  / 255;

    const maxChannel = Math.max(redUnit, greenUnit, blueUnit);
    const minChannel = Math.min(redUnit, greenUnit, blueUnit);
    const delta      = maxChannel - minChannel;

    let hue = 0;

    if (delta !== 0) {
        if (maxChannel === redUnit)        hue = ((greenUnit - blueUnit) / delta) % 6;
        else if (maxChannel === greenUnit) hue = (blueUnit - redUnit) / delta + 2;
        else                               hue = (redUnit - greenUnit) / delta + 4;
    }

    hue = (hue * 60 + 360) % 360;

    const saturation = maxChannel === 0 ? 0 : delta / maxChannel;
    const value      = maxChannel;

    return { h: hue, s: saturation * 100, v: value * 100 };
}

function hsvToRgb(hue, saturation, value) {
    const chroma = value * saturation;
    const huePrime = (hue % 360) / 60;
    const secondary = chroma * (1 - Math.abs(huePrime % 2 - 1));
    const offset = value - chroma;

    let red = 0;
    let green = 0;
    let blue = 0;

    if (huePrime < 1)      { red = chroma;    green = secondary; }
    else if (huePrime < 2) { red = secondary; green = chroma; }
    else if (huePrime < 3) { green = chroma;  blue = secondary; }
    else if (huePrime < 4) { green = secondary; blue = chroma; }
    else if (huePrime < 5) { red = secondary; blue = chroma; }
    else                   { red = chroma;    blue = secondary; }

    return {
        r: Math.round((red + offset) * 255),
        g: Math.round((green + offset) * 255),
        b: Math.round((blue + offset) * 255)
    };
}

function getLODForRadius(radius) {
    if      (radius < 10.0)  return 10;
    else if (radius < 20.0)  return 15;
    else if (radius < 40.0)  return 20;
    else if (radius < 200.0) return 30;
    else                     return 50;
}

// filled circle
function computeCirclePoints(radius) {
    const points = [];
    const segments = getLODForRadius(radius);
    const radiansPerSegment = 2 * pi / segments;

    for (let i = 0; i < segments; i++) {
        const radians = i * radiansPerSegment;

        points.push(Math.fround(radius * Math.cos(radians)));
        points.push(-Math.fround(radius * Math.sin(radians)));
    }

    return points;
}

// match the legacy glLineWidth algorithm
function computeLinePoints(x0, y0, x1, y1, lineWidthPx) {
    x0 = Math.floor(x0); y0 = Math.floor(y0);
    x1 = Math.floor(x1); y1 = Math.floor(y1);

    const w = Math.max(Math.round(lineWidthPx), 1);
    const lo = (w - 1) >> 1; // pixels before the center fragment
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);

    if (dx >= dy) { // grow vertically
        const ax = x1 >= x0 ? x0 : x0 + 1;
        const bx = x1 >= x0 ? x1 : x1 + 1;
        return [
            ax, y0 - lo,
            bx, y1 - lo,
            bx, y1 - lo + w,
            ax, y0 - lo + w
        ];
    } else { // grow horizontally
        const ay = y1 >= y0 ? y0 : y0 + 1;
        const by = y1 >= y0 ? y1 : y1 + 1;
        return [
            x0 - lo,     ay,
            x0 - lo + w, ay,
            x1 - lo + w, by,
            x1 - lo,     by
        ];
    }
}

function copyToClipboard(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
}