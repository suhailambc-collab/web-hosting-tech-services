document.addEventListener("DOMContentLoaded", () => {
    // Page load aagum podhu top position-la smooth structural rendering kaatathaan idhu
    if (!window.location.hash) {
        window.scrollTo({
            top: 0,
            behavior: 'auto'
        });
    }
});