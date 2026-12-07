// ==UserScript==
// @name         FI - Sort Dispatch Planner
// @version      1.0.0
// @description  Sorts possible vehicles by name
// @author       DrTraxx
// @match        https://fracht-imperium.de/game/tour-planner.php*
// @match        https://frachtimperium.de/game/tour-planner.php*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=fracht-imperium.de
// @grant        none
// ==/UserScript==

(function () {
    const wizard = document.getElementById('tourWizard');

    const observerConfig = {
        attributes: true,
        attributeFilter: ['hidden', 'disabled'],
        childList: true,
        subtree: true
    };

    const execute = () => {
        if (wizard.hidden) return;

        const select = document.getElementById('tpwVehicle');
        if (!select) return;

        observer.disconnect();

        const selected = select.value;

        const getName = option =>
            (option.textContent.split('·')[1] ?? '').trim();

        [...select.options]
            .filter(option => option.value !== '')
            .sort((a, b) => getName(a).localeCompare(
                getName(b), 'de', { numeric: true }
            ))
            .forEach(option => {
                option.hidden = option.disabled;
                select.appendChild(option);
            });

        select.value = selected;

        observer.observe(wizard, observerConfig);
    };

    const observer = new MutationObserver(execute);

    observer.observe(wizard, observerConfig);

    execute();
})();