const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach((image) => {
    image.addEventListener("click", () => {
        const overlay = document.createElement("div");

        overlay.classList.add("image-modal");

        overlay.innerHTML = `
            <div class="modal-content">
                <button class="close-modal">&times;</button>
                <img src="${image.src}" alt="${image.alt}">
            </div>
        `;

        document.body.appendChild(overlay);

        document.querySelector(".close-modal").addEventListener("click", () => {
            overlay.remove();
        });

        overlay.addEventListener("click", (event) => {
            if (event.target === overlay) {
                overlay.remove();
            }
        });
    });
});