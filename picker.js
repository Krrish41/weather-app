// A text field that suggests places while somebody types. Works with the mouse, a finger, the keyboard
// and a screen reader. The list of cities is loaded when a field is used for the first time.

let citiesLoaded = null;
function loadCities() {
    citiesLoaded ??= new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "cities.js";
        script.onload = () => resolve(readCities(CITY_LINES));
        script.onerror = () => resolve([]);
        document.head.append(script);
    });
    return citiesLoaded;
}

async function findSuggestions(query, count) {
    return suggestPlaces(query, { cities: await loadCities(), searchPlaces, count });
}

let pickers = 0;
function addPicker(input, onChoose) {
    const list = document.createElement("ul");
    list.className = "suggestions";
    list.id = `suggestions-${++pickers}`;
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", "Places");
    list.hidden = true;
    input.parentElement.append(list);
    for (const [name, value] of Object.entries({ role: "combobox", "aria-autocomplete": "list", "aria-expanded": "false", "aria-controls": list.id })) {
        input.setAttribute(name, value);
    }

    let places = [];
    let chosen = -1;
    let latest = 0;
    let timer = 0;

    function close() {
        latest++;
        clearTimeout(timer);
        list.hidden = true;
        chosen = -1;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
    }

    function mark(index) {
        chosen = index;
        [...list.children].forEach((item, i) => item.setAttribute("aria-selected", i === index));
        if (index < 0) input.removeAttribute("aria-activedescendant");
        else {
            input.setAttribute("aria-activedescendant", list.children[index].id);
            list.children[index].scrollIntoView({ block: "nearest" });
        }
    }

    function choose(place) {
        close();
        onChoose(place);
    }

    async function suggest() {
        const asked = ++latest;
        const query = input.value;
        const found = await findSuggestions(query);
        if (asked !== latest || document.activeElement !== input) return;
        places = found;
        list.replaceChildren(...places.map((place, i) => {
            const item = document.createElement("li");
            item.id = `${list.id}-${i}`;
            item.setAttribute("role", "option");
            const name = document.createElement("strong");
            name.textContent = place.name;
            const region = document.createElement("span");
            region.textContent = regionOf(place);
            item.append(name, " ", region);
            // Before the field loses the focus
            item.addEventListener("pointerdown", (event) => event.preventDefault());
            item.addEventListener("click", () => choose(place));
            return item;
        }));
        list.hidden = !places.length;
        input.setAttribute("aria-expanded", String(places.length > 0));
        mark(-1);
    }

    input.addEventListener("focus", loadCities);
    input.addEventListener("input", () => {
        clearTimeout(timer);
        if (input.value.trim().length < 2) close();
        else timer = setTimeout(suggest, 140);
    });
    input.addEventListener("keydown", (event) => {
        if (list.hidden) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            // One step before the first place is the text itself.
            mark(((chosen + 1 + step + places.length + 1) % (places.length + 1)) - 1);
        } else if (event.key === "Enter" && chosen >= 0) {
            event.preventDefault();
            choose(places[chosen]);
        } else if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            close();
        }
    });
    input.addEventListener("blur", close);
    return { close };
}
