// DIGITAL CLOCK PROGRAM

let use24Hour = false;

function updateClock(){
    const now = new Date();
    const hours24 = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    let hours;
    let suffix = '';
    if (use24Hour) {
        hours = hours24.toString().padStart(2, '0');
    } else {
        const hours12 = hours24 % 12 || 12;
        hours = hours12.toString().padStart(2, '0');
        suffix = ' ' + (hours24 >= 12 ? 'PM' : 'AM');
    }

    const timestring = `${hours}:${minutes}:${seconds}${suffix}`;
    const el = document.getElementById('clock');
    if (el) el.textContent = timestring;
}

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('toggleFormat');
    if (toggle) {
        toggle.addEventListener('click', () => {
            use24Hour = !use24Hour;
            toggle.textContent = use24Hour ? 'Switch to 12-hour' : 'Switch to 24-hour';
            toggle.setAttribute('aria-pressed', use24Hour ? 'true' : 'false');
        });
    }

    updateClock();
    setInterval(updateClock, 1000);
});