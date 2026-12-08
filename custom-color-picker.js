const customColorPickers = document.querySelectorAll(".custom-color-picker");
const copySvgPath = `<path fill="currentColor" d="M8.50893 12.5714C8.13393 12.5714 7.77679 12.497 7.4375 12.3482C7.09821 12.1935 6.8006 11.9911 6.54464 11.7411C6.29464 11.4851 6.09226 11.1875 5.9375 10.8482C5.78869 10.5089 5.71429 10.1518 5.71429 9.77679V2.79464C5.71429 2.41964 5.78869 2.0625 5.9375 1.72321C6.09226 1.38393 6.29464 1.08929 6.54464 0.839286C6.8006 0.583333 7.09821 0.380952 7.4375 0.232143C7.77679 0.077381 8.13393 0 8.50893 0H13.2054C13.5804 0 13.9375 0.077381 14.2768 0.232143C14.6161 0.380952 14.9107 0.583333 15.1607 0.839286C15.4167 1.08929 15.619 1.38393 15.7679 1.72321C15.9226 2.0625 16 2.41964 16 2.79464V9.77679C16 10.1518 15.9226 10.5089 15.7679 10.8482C15.619 11.1875 15.4167 11.4851 15.1607 11.7411C14.9107 11.9911 14.6161 12.1935 14.2768 12.3482C13.9375 12.497 13.5804 12.5714 13.2054 12.5714H8.50893ZM13.1429 11.4286C13.375 11.4286 13.5952 11.3839 13.8036 11.2946C14.0119 11.2054 14.1935 11.0833 14.3482 10.9286C14.5089 10.7679 14.6339 10.5833 14.7232 10.375C14.8125 10.1667 14.8571 9.94643 14.8571 9.71429V2.85714C14.8571 2.625 14.8125 2.40476 14.7232 2.19643C14.6339 1.9881 14.5089 1.80655 14.3482 1.65179C14.1935 1.49107 14.0119 1.36607 13.8036 1.27679C13.5952 1.1875 13.375 1.14286 13.1429 1.14286H8.57143C8.33929 1.14286 8.11905 1.1875 7.91071 1.27679C7.70238 1.36607 7.51786 1.49107 7.35714 1.65179C7.20238 1.80655 7.08036 1.9881 6.99107 2.19643C6.90179 2.40476 6.85714 2.625 6.85714 2.85714V9.71429C6.85714 9.94643 6.90179 10.1667 6.99107 10.375C7.08036 10.5833 7.20238 10.7679 7.35714 10.9286C7.51786 11.0833 7.70238 11.2054 7.91071 11.2946C8.11905 11.3839 8.33929 11.4286 8.57143 11.4286H13.1429ZM2.79464 16C2.41964 16 2.0625 15.9256 1.72321 15.7768C1.38393 15.622 1.08631 15.4196 0.830357 15.1696C0.580357 14.9137 0.377976 14.6161 0.223214 14.2768C0.0744048 13.9375 0 13.5804 0 13.2054V6.22321C0 5.84821 0.0744048 5.49107 0.223214 5.15179C0.377976 4.8125 0.580357 4.51786 0.830357 4.26786C1.08631 4.0119 1.38393 3.80952 1.72321 3.66071C2.0625 3.50595 2.41964 3.42857 2.79464 3.42857H4.57143V4.57143H2.85714C2.625 4.57143 2.40476 4.61607 2.19643 4.70536C1.9881 4.79464 1.80357 4.91964 1.64286 5.08036C1.4881 5.23512 1.36607 5.41667 1.27679 5.625C1.1875 5.83333 1.14286 6.05357 1.14286 6.28571V13.1429C1.14286 13.375 1.1875 13.5952 1.27679 13.8036C1.36607 14.0119 1.4881 14.1964 1.64286 14.3571C1.80357 14.5119 1.9881 14.6339 2.19643 14.7232C2.40476 14.8125 2.625 14.8571 2.85714 14.8571H7.42857C7.6131 14.8571 7.78869 14.8304 7.95536 14.7768C8.12202 14.7232 8.27679 14.6458 8.41964 14.5446C8.5625 14.4435 8.6875 14.3244 8.79464 14.1875C8.90179 14.0446 8.98512 13.8869 9.04464 13.7143H10.2321C10.1667 14.0417 10.0446 14.3452 9.86607 14.625C9.69345 14.9048 9.48214 15.1458 9.23214 15.3482C8.98214 15.5506 8.70238 15.7113 8.39286 15.8304C8.08333 15.9435 7.76191 16 7.42857 16H2.79464Z"/>`;
const copyCheckmarkPath    = `<path fill="currentColor" d="M3 8C3 7.78333 3.07775 7.59583 3.23326 7.4375C3.38876 7.27917 3.57292 7.2 3.78571 7.2C3.99851 7.2 4.18266 7.27917 4.33817 7.4375L6.92857 10.0625L12.6618 4.2375C12.8173 4.07917 13.0015 4 13.2143 4C13.4271 4 13.6112 4.07917 13.7667 4.2375C13.9222 4.39583 14 4.58333 14 4.8C14 5.01667 13.9222 5.20417 13.7667 5.3625L7.48103 11.7625C7.32552 11.9208 7.14137 12 6.92857 12C6.71577 12 6.53162 11.9208 6.37612 11.7625L3.23326 8.5625C3.07775 8.40417 3 8.21667 3 8Z"/>` ;

/// API ///

function getColorPickerHsv(pickerElement) {
    if (!pickerElement) return { h: 0, s: 0, v: 1 };

    const s = getComputedStyle(pickerElement);

    return {
        h: Number(s.getPropertyValue("--hue") ?? 0),
        s: Number(s.getPropertyValue("--saturation") ?? 0),
        v: Number(s.getPropertyValue("--value") ?? 100)
    };
}

function setColorPickerHsv(pickerElement, h, s, v) {
    pickerElement.style.setProperty("--hue", `${h}`);
    pickerElement.style.setProperty("--saturation", `${s}`);
    pickerElement.style.setProperty("--value", `${v}`);

    const box = pickerElement.querySelector(".custom-color-picker-box"); if (!box) return;
    const thumb = box.querySelector(".custom-color-picker-thumb"); if (!thumb) return;

    updateBoxThumbColor(pickerElement, thumb, s / 100, v / 100);
    updateBoxThumbPosition(box, thumb, s / 100, v / 100);
    hueChanged(h, pickerElement);

    const hueSliderWrapper = pickerElement.querySelector(".custom-hue-slider-wrapper"); if (!hueSliderWrapper) return;
    const hueSlider = hueSliderWrapper.querySelector("input.custom-hue-slider"); if (!hueSlider) return;
    const hueThumb  = hueSliderWrapper.querySelector(".custom-hue-slider-thumb"); if (!hueThumb) return;

    hueSlider.value = h;
    updateHueSlider(hueSliderWrapper, hueSlider, hueThumb);
}

///////////

function updateBoxThumbColor(picker, thumb, s, v) {
    const hue = Number(getComputedStyle(picker).getPropertyValue("--hue").trim());
    const hsl = hsvToHsl(hue, s, v);

    thumb.style.backgroundColor = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

function updateBoxThumbPosition(box, thumb, xFactor, yFactor) {
    const rect = box.getBoundingClientRect();

    const x = clamp(xFactor * rect.width, 0, rect.width);
    const y = clamp((1 - yFactor) * rect.height, 0, rect.height);

    thumb.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`;
}

function colorBoxPressed(picker, box, thumb, pickerState, mouseX, mouseY) {
    const rect = box.getBoundingClientRect();

    const x = clamp(mouseX - rect.x, 0, rect.width);
    const y = clamp(mouseY - rect.y, 0, rect.height);

    pickerState.saturation = x / rect.width; // 0-1
    pickerState.value      = 1 - y / rect.height; // 0-1

    picker.style.setProperty("--saturation", `${pickerState.saturation * 100}`);
    picker.style.setProperty("--value",      `${pickerState.value      * 100}`);

    updateBoxThumbColor(picker, thumb, pickerState.saturation, pickerState.value);
    updateBoxThumbPosition(box, thumb, pickerState.saturation, pickerState.value);
    
    userChangedOption();
} 

function createHueSlider(hueString, changeCallback) {
    const slider = document.createElement("input");
    slider.setAttribute("type", "range");
    slider.className = "custom-hue-slider";
    slider.setAttribute("min", "0");
    slider.setAttribute("max", "360");
    slider.setAttribute("step", "1");
    slider.setAttribute("value", hueString);

    return setupCustomHueSlider(slider, (newHue) => changeCallback?.(newHue));
}

function hueChanged(newHue, picker) {
    picker.style.setProperty("--hue", newHue);
}

function setupCustomColorPicker(picker) {

    const pickerState = { saturation: 0, value: 1 };

    const box = document.createElement("div"); box.className = "custom-color-picker-box";
    const thumb = document.createElement("div"); thumb.className = "custom-color-picker-thumb";
    const slider = createHueSlider(
        getComputedStyle(picker).getPropertyValue("--hue").trim(),
        (newHue) => {
            hueChanged(newHue, picker);
            updateBoxThumbColor(picker, thumb, pickerState.saturation, pickerState.value);
        }
    );

    const copyHsvButton = document.createElement("button"); copyHsvButton.textContent = "HSV";
    const copyRgbButton = document.createElement("button"); copyRgbButton.textContent = "RGB";
    const buttonContainer = document.createElement("span");

    const copyHsvSvg = createSvgElement(copySvgPath, 16, 16, "custom-color-picker-copy-icon");
    const copyRgbSvg = createSvgElement(copySvgPath, 16, 16, "custom-color-picker-copy-icon");

    box.append(thumb);
    picker.append(box);
    picker.append(slider);

    copyHsvButton.prepend(copyHsvSvg);
    copyRgbButton.prepend(copyRgbSvg);

    buttonContainer.append(copyHsvButton, copyRgbButton);
    picker.append(buttonContainer);

    box.addEventListener("pointerdown", (e) => {
        box.setPointerCapture(e.pointerId);
        colorBoxPressed(picker, box, thumb, pickerState, e.clientX, e.clientY);
    });

    box.addEventListener("pointermove", (e) => {
        if (!box.hasPointerCapture(e.pointerId)) return;
        colorBoxPressed(picker, box, thumb, pickerState, e.clientX, e.clientY);
    });

    // mastering the copy buttons
    copyHsvButton.addEventListener("click", () => {
        copyHsvSvg.innerHTML = copyCheckmarkPath;

        const hsv = getColorPickerHsv(picker);

        copyToClipboard(`hsv(${hsv.h}, ${hsv.s}, ${hsv.v})`);
        setTimeout(() => copyHsvSvg.innerHTML = copySvgPath, 1000);
    });

    copyRgbButton.addEventListener("click", () => {
        copyRgbSvg.innerHTML = copyCheckmarkPath;

        const hsv = getColorPickerHsv(picker);
        const rgb = hsvToRgb(hsv.h, hsv.s / 100, hsv.v / 100);

        copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`);
        setTimeout(() => copyRgbSvg.innerHTML = copySvgPath, 1000);
    });
}

customColorPickers.forEach((picker) => {
    setupCustomColorPicker(picker);
});