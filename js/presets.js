const presetsPanel = document.querySelector(".preset-sidebar");
const presetInputs = presetsPanel.querySelectorAll("input");

let presetActivated = false;

function uncheckAllPresetButtons() {
    presetInputs.forEach((input) => {
        input.checked = false;
    });
}

function userChangedOption() {
    if (presetActivated) uncheckAllPresetButtons();
    presetActivated = false;
}

function applyPreset(input) {

    const r = Number(input.dataset.red ?? 255);
    const g = Number(input.dataset.green ?? 255);
    const b = Number(input.dataset.blue ?? 255);

    const hsv = rgbToHsv(r, g, b);

    setColorPickerHsv(colorPicker, hsv.h, hsv.s, hsv.v);

    setSliderValue(durationInput, input.dataset.duration ?? 0);
    setSliderValue(startRadiusInput, input.dataset.startRadius ?? 0);
    setSliderValue(endRadiusInput, input.dataset.endRadius ?? 0);
    setSliderValue(lineWidthInput, 2); // default is 2, no presets use it for now
    setSliderValue(opacityModInput, 1) // default is 1, no presets use it for now

    blendingCheckbox.checked = true; // default is true, no presets use it for now
    fadeInCheckbox.checked = input.dataset.fadeIn === "true";
    easeOutCheckbox.checked = input.dataset.easeOut === "true";

    setDropdownValue(circleModeDropdown, input.dataset.circleMode ?? "filled");
    presetActivated = true;
}

presetsPanel.addEventListener("click", (e) => {
    const input = e.target.closest("input");
    if (!input) return;

    applyPreset(input);   
});