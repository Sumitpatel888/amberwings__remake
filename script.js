// Helper: Easing
function openPage(page) {
    window.open(page, "_blank");
}


const buynowButton = document.querySelector('.buynow');

buynowButton.addEventListener('click', () => {
    openPage('purchase.html');
});