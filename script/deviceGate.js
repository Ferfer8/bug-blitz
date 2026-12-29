/* Sends touch-only devices (phones & tablets) to DesktopOnly.html, since the game needs a mouse or trackpad.
   Loaded without defer at the top of every page's <head> so it runs before the page is shown. */
(function () {
    const isGatePage = document.documentElement.id === 'desktopOnly';

    // True if ANY connected input is a mouse/trackpad, so touchscreen laptops can still play
    const mouseQuery = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const touchFirstQuery = window.matchMedia('(pointer: coarse)');

    function isBlocked() {
        const hasTouch = navigator.maxTouchPoints > 0 || touchFirstQuery.matches;
        if (!hasTouch) return false;

        // Some phones (e.g. ones with a stylus) report a mouse-like input, so also rule out phone-sized screens
        const isPhone = touchFirstQuery.matches && Math.min(screen.width, screen.height) < 600;
        return isPhone || !mouseQuery.matches;
    }

    function checkDevice() {
        const blocked = isBlocked();

        if (blocked && !isGatePage) {
            document.documentElement.style.visibility = 'hidden'; // Avoids a flash of the page before leaving
            window.location.replace('DesktopOnly.html');
        } else if (!blocked && isGatePage) {
            window.location.replace('index.html');
        }
    }

    checkDevice();

    // Lets a tablet in as soon as a mouse or trackpad is connected
    if (isGatePage) {
        mouseQuery.addEventListener('change', checkDevice);
    }
})();
