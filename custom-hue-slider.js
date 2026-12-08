function updateHueSlider(wrapper, slider, thumb, changeCallback = null) {
    const progress = (slider.value - slider.min) / (slider.max - slider.min);

    wrapper.style.setProperty("--progress", progress);
    slider.style.setProperty("--slider-hue", `${slider.value}`);
    thumb.style.backgroundColor = `hsl(${slider.value}, 100%, 50%)`;

    changeCallback?.(slider.value);
}

function setupCustomHueSlider(slider, changeCallback) {
    const wrapper = document.createElement("span"); wrapper.className = "custom-hue-slider-wrapper";
    const thumb = document.createElement("div"); thumb.className = "custom-hue-slider-thumb";

    slider.replaceWith(wrapper);
    wrapper.append(slider, thumb);

    slider.addEventListener("input", () => {
        updateHueSlider(wrapper, slider, thumb, changeCallback)
        userChangedOption();
    });
    updateHueSlider(wrapper, slider, thumb, changeCallback)

    return wrapper;
}