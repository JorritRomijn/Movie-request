(() => {
    "use strict";

    const navigationItemClass = "movieRequestsNavItem";
    let activeDialog;

    function getServerAddress() {
        const apiClient = window.ApiClient;
        const address = apiClient?.serverAddress?.() || window.location.origin;
        return address.replace(/\/+$/, "");
    }

    function closeDialog() {
        if (!activeDialog) return;

        document.removeEventListener("keydown", activeDialog.onKeyDown);
        activeDialog.dialog.remove();
        if (activeDialog.previousFocus instanceof HTMLElement) {
            activeDialog.previousFocus.focus();
        }
        activeDialog = undefined;
    }

    function openDialog() {
        if (activeDialog) return;

        const dialog = document.createElement("div");
        dialog.setAttribute("role", "dialog");
        dialog.setAttribute("aria-modal", "true");
        dialog.setAttribute("aria-label", "Movie Requests");
        Object.assign(dialog.style, {
            position: "fixed",
            inset: "0",
            zIndex: "99999",
            display: "flex",
            flexDirection: "column",
            background: "#101218"
        });

        const header = document.createElement("header");
        Object.assign(header.style, {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 16px",
            background: "#20232c",
            color: "#fff"
        });

        const title = document.createElement("strong");
        title.textContent = "Movie Requests";
        header.append(title);

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.textContent = "Close";
        closeButton.setAttribute("aria-label", "Close Movie Requests");
        closeButton.addEventListener("click", closeDialog);
        header.append(closeButton);

        const frame = document.createElement("iframe");
        frame.title = "Movie Requests";
        frame.src = `${getServerAddress()}/MovieRequests/page`;
        Object.assign(frame.style, {
            flex: "1",
            width: "100%",
            border: "0",
            background: "#101218"
        });

        dialog.append(header, frame);
        dialog.addEventListener("click", event => {
            if (event.target === dialog) closeDialog();
        });

        const onKeyDown = event => {
            if (event.key === "Escape") closeDialog();
        };
        activeDialog = {
            dialog,
            onKeyDown,
            previousFocus: document.activeElement
        };
        document.addEventListener("keydown", onKeyDown);
        document.body.append(dialog);
        closeButton.focus();
    }

    function addNavigationItem() {
        const drawer = document.querySelector(".mainDrawer-scrollContainer");
        if (!drawer || drawer.querySelector(`.${navigationItemClass}`)) return;

        const link = document.createElement("a");
        link.className = `navMenuOption lnkMediaFolder emby-button ${navigationItemClass}`;
        link.href = "#movie-requests";
        link.setAttribute("aria-label", "Movie Requests");
        link.addEventListener("click", event => {
            event.preventDefault();
            openDialog();
        });

        const icon = document.createElement("span");
        icon.className = "navMenuOptionIcon material-icons";
        icon.textContent = "movie";

        const label = document.createElement("span");
        label.className = "sectionName navMenuOptionText";
        label.textContent = "Movie Requests";

        link.append(icon, label);
        drawer.append(link);
    }

    function initialize() {
        addNavigationItem();

        const observer = new MutationObserver(() => {
            addNavigationItem();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();
