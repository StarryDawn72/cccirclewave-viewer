const customDropdowns = document.querySelectorAll(".custom-dropdown");
const chevronPath = `<path fill="currentColor" d="M0 0.75C0 0.648438 0.0195312 0.552734 0.0585938 0.462891C0.0976562 0.369141 0.150391 0.289062 0.216797 0.222656C0.287109 0.152344 0.367188 0.0976562 0.457031 0.0585938C0.550781 0.0195312 0.648438 0 0.75 0C0.847656 0 0.943359 0.0214844 1.03711 0.0644531C1.13086 0.103516 1.21094 0.15625 1.27734 0.222656L4.49414 3.44531L7.7168 0.222656C7.86523 0.0742188 8.04297 0 8.25 0C8.35156 0 8.44727 0.0214844 8.53711 0.0644531C8.62695 0.103516 8.70508 0.158203 8.77148 0.228516C8.8418 0.294922 8.89648 0.373047 8.93555 0.462891C8.97852 0.552734 9 0.648438 9 0.75C9 0.957031 8.92578 1.13477 8.77734 1.2832L5.02734 5.0332C4.95703 5.10352 4.875 5.1582 4.78125 5.19727C4.69141 5.23633 4.5957 5.25586 4.49414 5.25586C4.29102 5.25586 4.11523 5.18164 3.9668 5.0332L0.216797 1.2832C0.0722656 1.13867 0 0.960938 0 0.75Z"/>`;
const dropdownPickerMargin = 5;

let currentOpenPicker = null;
let currentOpenDropdown = null;
let currentState = null;
let selectedIndex = -1; // for keyboard support

const allPickers = [];

/// API ///

function setDropdownValue(dropdown, value) {

    selectDropdownOption(
        dropdown,
        dropdown.querySelectorAll("option"),
        dropdown.parentElement.parentElement.nextElementSibling.querySelectorAll("button"),
        value
    );
}

///////////

function selectSelectedIndex() {
    if (!currentOpenPicker || !currentOpenDropdown) return;

    const buttons = currentOpenPicker.querySelectorAll("button");
    const options = currentOpenDropdown.querySelectorAll("option");

    wrapSelectedIndex(buttons.length - 1);
    const value = options[selectedIndex].value;

    selectDropdownOption(currentOpenDropdown, options, buttons, value);
    if (currentState !== null) currentState.open = false;

    closeDropdown(currentOpenDropdown, currentOpenPicker); 
}

function wrapSelectedIndex(maxIndex) {
    if (selectedIndex < 0)
        selectedIndex = maxIndex;

    else if (selectedIndex > maxIndex)
             selectedIndex = 0;
}

function updateSelectedIndex(nowrap = false) {
    if (!currentOpenPicker) return;
    const buttons = currentOpenPicker.querySelectorAll("button");

    if (!nowrap) wrapSelectedIndex(buttons.length - 1);

    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];

        i == selectedIndex
            ? button.classList.add("selected")
            : button.classList.remove("selected");
    }

    userChangedOption();
}

function resetSelectedIndex() {
    selectedIndex = -1;   
    updateSelectedIndex(true);
}

function closeAllDropdowns() {
    if (currentState) currentState.open = false;

    customDropdowns.forEach((dropdown) => {
        closeDropdown(dropdown, null);
    });

    allPickers.forEach((picker) => {
        closeDropdown(null, picker);
    })
}

function closeDropdown(dropdown, picker) {
    resetSelectedIndex();
    
    if (dropdown) {
        dropdown.classList.remove("open");
        dropdown.setAttribute("aria-expanded", "false");
    }
    if (picker) {
        picker.classList.remove("open");
        picker.style.pointerEvents = "none";
    }

    currentOpenPicker = null;
    currentOpenDropdown = null;
    currentState = null;
}

function openDropdown(dropdown, picker) {
    if (dropdown) {
        dropdown.classList.add("open");
        dropdown.setAttribute("aria-expanded", "true");
        currentOpenDropdown = dropdown;
    }

    if (picker) {
        picker.classList.add("open");
        picker.addEventListener("transitionend", () => {
            if (picker.classList.contains("open")) {
                picker.style.pointerEvents = "auto";
            }
        }, { once: true });        
        currentOpenPicker = picker;
    }
}

function dropdownPressed(dropdown, state, picker) {
    const wasOpen = state.open;

    closeAllDropdowns();

    if (wasOpen) return;

    state.open = true;
    openDropdown(dropdown, picker);
    currentState = state;
    updatePickerPosition(dropdown, picker);
}

function selectDropdownOption(dropdown, options, buttons, value) {
    options.forEach((option, index) => {
        const isSelected = option.value == value;

        isSelected
            ? option.setAttribute("selected", "")
            : option.removeAttribute("selected");

        const button = buttons[index];
        if (button) button.setAttribute("aria-selected", isSelected);
    });

    if (dropdown.value === value) return;

    dropdown.value = value;
    dropdown.dispatchEvent(new Event("change", { bubbles: true }));
}

function updatePickerPosition(dropdown, picker) {
    const rect = dropdown.getBoundingClientRect();

    picker.style.left     = (rect.left + window.scrollX) + "px";
    picker.style.top      = (rect.bottom + window.scrollY + dropdownPickerMargin) + "px";
    picker.style.width    = rect.width + "px";
}

function createDropdownPicker(dropdown, state) {
    const picker = document.createElement("div"); picker.className = "custom-dropdown-picker";
    const options = dropdown.querySelectorAll("option");


    // create the options
    options.forEach((option) => {

        const button = document.createElement("button");
        button.textContent = option.textContent;

        picker.append(button);

        button.addEventListener("click", () => {
            const buttons = picker.querySelectorAll("button");

            selectDropdownOption(dropdown, options, buttons, option.value);
            closeDropdown(dropdown, picker);
            state.open = false;

            userChangedOption();
        });

        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", option.hasAttribute("selected"));
    });

    updatePickerPosition(dropdown, picker);

    return picker;
}

function accessibilitySetup(dropdown, picker, chevron) {
    const pickerId = `custom-dropdown-picker-${allPickers.length}`;

    dropdown.setAttribute("role", "combobox");
    dropdown.setAttribute("aria-haspopup", "listbox");
    dropdown.setAttribute("aria-expanded", "false");
    dropdown.setAttribute("aria-controls", pickerId);

    picker.id = pickerId;
    picker.setAttribute("role", "listbox");

    chevron.setAttribute("aria-hidden", "true");
}

function handleOpenKey(e) {
    if (!currentOpenDropdown || !currentOpenPicker || e.repeat) return;
    const key = e.key;

    // epic keyboard support
    if (key == "Escape") {
        closeAllDropdowns();
    }
    else if (key == "ArrowUp") {
        selectedIndex--;
        updateSelectedIndex();
    }
    else if (key == "ArrowDown") {
        selectedIndex++;
        updateSelectedIndex()
    }
    else if (key == "Enter") {
        selectSelectedIndex();
    }
    else if (key == "Home") {
        selectedIndex = 0;
        updateSelectedIndex();
    }
    else if (key == "End") {
        selectedIndex = -1;
        updateSelectedIndex();
    }
}

function setupCustomDropdown(dropdown) {
    const state = {
        open: false
    }
    
    const wrapper = document.createElement("span"); wrapper.className = "custom-dropdown-wrapper";
    const chevron = createSvgElement(chevronPath, 9, 6, "custom-dropdown-chevron");
    const title   = document.createElement("span"); title.className = "custom-dropdown-title"; 
    const dropdownGroup = document.createElement("span"); dropdownGroup.className = "custom-dropdown-group";
    const picker = createDropdownPicker(dropdown, state);
    
    title.textContent = dropdown.dataset.title ?? "";
    if (dropdown.dataset.fillParent === "true") wrapper.classList.add("fill-parent");

    dropdown.replaceWith(wrapper);
    dropdownGroup.append(dropdown, chevron);
    wrapper.append(title, dropdownGroup);

    wrapper.after(picker);
    allPickers.push(picker);

    accessibilitySetup(dropdown, picker, chevron);

    dropdown.addEventListener("mousedown", (e) => {
        e.preventDefault();
        dropdownPressed(dropdown, state, picker);
    });

    dropdown.addEventListener("keydown", (e) => {
        const openKeys = [" ", "Enter", "ArrowDown", "ArrowUp"];

        if (state.open || !openKeys.includes(e.key)) return;

        e.preventDefault();
        e.stopPropagation();
        dropdownPressed(dropdown, state, picker);
    });
}

document.addEventListener("mousedown", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const clickedOutside = currentOpenDropdown && currentOpenPicker &&
                          !currentOpenDropdown.contains(target) &&
                          !currentOpenPicker.contains(target);

    if (clickedOutside) {
        closeAllDropdowns();
    }
});


document.addEventListener("keydown", (e) => {
    if (!currentOpenDropdown || !currentOpenPicker) return;

    const handledKeys = ["Escape", "ArrowUp", "ArrowDown", "Enter"];
    if (handledKeys.includes(e.key)) e.preventDefault();

    handleOpenKey(e);
});

customDropdowns.forEach((dropdown) => {
    setupCustomDropdown(dropdown);
});