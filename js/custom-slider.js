const customSliders = document.querySelectorAll(".custom-slider");

/// API ///

function setSliderValue(slider, value) {
    slider.value = value.toString();

    const stepText = slider.step.includes(".") ? slider.step : "";
    const decimalCount = stepText ? stepText.split(".")[1].length : 0;

    const percentString = ((slider.value - slider.min) / (slider.max - slider.min) * 100).toString() + "%";
    slider.style.setProperty("--progress", percentString);

    const label = slider.parentElement.querySelector(".custom-slider-label");
    if (label) label.textContent = Number(slider.value).toFixed(decimalCount);
}

///////////

function setupCustomSlider(slider) {
    const wrapper = document.createElement("span"); wrapper.className = "custom-slider-wrapper";
    const label   = document.createElement("span"); label.className   = "custom-slider-label";
    const title   = document.createElement("span"); title.className   = "custom-slider-title"; 
    const sliderLabelGroup = document.createElement("span"); sliderLabelGroup.className = "custom-slider-label-group"; 

    if (slider.dataset.fillParent === "true") wrapper.classList.add("fill-parent");

    title.textContent = slider.dataset.title ?? "";

    slider.replaceWith(wrapper);
    sliderLabelGroup.append(slider, label);
    wrapper.append(title, sliderLabelGroup);

    // pad with zeros so it doesn't glitch out
    const stepText = slider.step.includes(".") ? slider.step : "";
    const decimalCount = stepText ? stepText.split(".")[1].length : 0;

    const update = () => {
        const percentString = ((slider.value - slider.min) / (slider.max - slider.min) * 100).toString() + "%";
        slider.style.setProperty("--progress", percentString);
        label.textContent = Number(slider.value).toFixed(decimalCount);
        userChangedOption();
    }

    slider.addEventListener("input", update);
    update();
}

customSliders.forEach((slider) => {
    setupCustomSlider(slider);
});