const customCheckboxes = document.querySelectorAll("input.custom-checkbox");
const checkmarkPath    = `<path fill="currentColor" d="M0 5C0 4.72917 0.0989583 4.49479 0.296875 4.29688C0.494792 4.09896 0.729167 4 1 4C1.27083 4 1.50521 4.09896 1.70312 4.29688L5 7.57812L12.2969 0.296875C12.4948 0.0989583 12.7292 0 13 0C13.2708 0 13.5052 0.0989583 13.7031 0.296875C13.901 0.494792 14 0.729167 14 1C14 1.27083 13.901 1.50521 13.7031 1.70312L5.70312 9.70312C5.50521 9.90104 5.27083 10 5 10C4.72917 10 4.49479 9.90104 4.29688 9.70312L0.296875 5.70312C0.0989583 5.50521 0 5.27083 0 5Z"/>` ;

// no API, just read and write to `checked`

function setupCustomCheckbox(checkbox) {
    const wrapper   = document.createElement("span"); wrapper.className = "custom-checkbox-wrapper";
    const checkmark = createSvgElement(checkmarkPath, 14, 10, "custom-checkbox-checkmark");
    const title     = document.createElement("span"); title.className = "custom-checkbox-title"; 
    const checkboxGroup = document.createElement("span"); checkboxGroup.className = "custom-checkbox-group";

    title.textContent = checkbox.dataset.title ?? "";
    if (checkbox.dataset.fillParent === "true") wrapper.classList.add("fill-parent");

    checkbox.addEventListener('change', () => {
        userChangedOption();
    });

    checkbox.replaceWith(wrapper);
    checkboxGroup.append(checkbox, checkmark);
    wrapper.append(title, checkboxGroup);
}

customCheckboxes.forEach((checkbox) => {
    setupCustomCheckbox(checkbox);
});