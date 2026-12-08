const previewContainer = document.querySelector(".preview-container");
const blendingCheckbox = document.querySelector('input[name="blending-checkbox"]');
const opacityModInput = document.querySelector('input[name="opacity-mod"]');
const startRadiusInput = document.querySelector('input[name="start-radius"]');
const endRadiusInput = document.querySelector('input[name="end-radius"]');
const durationInput = document.querySelector('input[name="duration"]');
const delayInput = document.querySelector('input[name="delay"]');
const fadeInCheckbox = document.querySelector('input[name="fade-in-checkbox"]');
const easeOutCheckbox = document.querySelector('input[name="ease-out-checkbox"]');
const lineWidthInput = document.querySelector('input[name="line-width"]');
const colorPicker = document.querySelector(".color-picker");
const circleModeDropdown = document.querySelector('select[name="circle-mode-dropdown"]');

const defaultDesignResolutionHeight = 320; // GD's default

let app = null;

function drawFilledCircle(gfx, radius) {
    gfx.poly(computeCirclePoints(radius))
       .fill({
           color: { h: h, s: s, v: v },
           alpha: clamp(opacity / 255 * opacityMod, 0, 1)
       });
}

function drawLine(gfx, x0, y0, x1, y1) {
    gfx.poly(computeLinePoints(x0, y0, x1, y1, lineWidth / window.devicePixelRatio))
       .fill({
           color: { h: h, s: s, v: v },
        //    alpha: 0.5
           alpha: clamp(opacity / 255 * opacityMod, 0, 1)
       });
}

function drawCircle(gfx, radius) {
    const segments = getLODForRadius(radius);
    const points = computeCirclePoints(radius);

    if (segments < 2) return;

    for (let i = 0; i < segments - 1; i++) {
        const xIndex = i * 2;
        const yIndex = xIndex + 1;

        const x0 = points[xIndex];
        const y0 = points[yIndex];

        const x1 = points[xIndex + 2];
        const y1 = points[yIndex + 2];

        drawLine(gfx, x0, y0, x1, y1);
    }

    // connect the first to the last
    if (segments > 2) {
        drawLine(gfx,
            points[points.length - 2],
            points[points.length - 1],
            points[0],
            points[1]
        );
    }
}

function draw(gfx) {
    gfx.clear();

    const ratio = app.screen.height / defaultDesignResolutionHeight;
    const effectiveRadius = clamp(currentRadius * ratio, 0.0000001, 999);

    if (circleMode == "outline")
        drawCircle(gfx, effectiveRadius);
    else
        drawFilledCircle(gfx, effectiveRadius);
        
    
    gfx.position.set(app.screen.width / 2, app.screen.height / 2);
    gfx.blendMode = blending ? "add" : "normal";
}

function update(dt) {
    blending = blendingCheckbox.checked;
    opacityMod = Number(opacityModInput.value);
    lineWidth = Number(lineWidthInput.value);
    circleMode = circleModeDropdown.value;

    const hsv = getColorPickerHsv(colorPicker);
    h = hsv.h;
    s = hsv.s;
    v = hsv.v;
    
    const startRadius = Number(startRadiusInput.value);
    const endRadius   = Number(endRadiusInput.value);
    const duration    = Math.max(0.0000001, Number(durationInput.value));
    const delay       = Number(delayInput.value);
    const fadeIn      = fadeInCheckbox.checked;
    const easeOut     = easeOutCheckbox.checked;

    elapsed += dt;

    const cycleLength = duration + delay;

    if (elapsed >= cycleLength) {
        elapsed %= cycleLength;
    }

    let t = clamp(elapsed / duration, 0, 1);

    if (fadeIn) {
        currentRadius = lerp(startRadius, endRadius, t);

        opacity = t < 0.5
            ? lerp(0, 255, t * 2)
            : lerp(255, 0, (t - 0.5) * 2);
    }
    else {
        if (easeOut) t = easeOutQuad(t);
        currentRadius = lerp(startRadius, endRadius, t);
        opacity       = lerp(255, 0, t);
    }

}

// ensure sharp pixels
function watchPixelRatio(app) {
    const query = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);

    query.addEventListener("change", () => {
        app.renderer.resolution = window.devicePixelRatio;
        app.resize();
        watchPixelRatio(app);
    }, { once: true });
}

(async () => {
    app = new PIXI.Application();

    await app.init({
        resizeTo: previewContainer,
        // background: "#22221e",
        antialias: false,
        resolution: window.devicePixelRatio,
        autoDensity: true
    });

    previewContainer.append(app.canvas);

    const gfx = new PIXI.Graphics();
    gfx.blendMode = "add";
    app.stage.addChild(gfx);

    app.ticker.add((ticker) => {
        update(ticker.deltaMS / 1000.0); 
        draw(gfx);  
    });

    watchPixelRatio(app);
})();