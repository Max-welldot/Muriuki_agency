const whatsappNumber = "254757472945";

document.querySelectorAll(".btn, .whatsapp").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        window.open(`https://wa.me/${whatsappNumber}`, "_blank");
    });
});