document.addEventListener("DOMContentLoaded", function() {
    const images = document.querySelectorAll(".gallery-img");
    const viewer = document.getElementById("fullscreenViewer");
    const fullImg = document.getElementById("fullscreenImg");
    const closeBtn = document.getElementById("closeBtn");
    const saveBtn = document.getElementById("saveBtn");

    images.forEach(img => {
        img.addEventListener("click", () => {
            viewer.style.display = "flex";
            fullImg.src = img.src;

            saveBtn.onclick = () => {
                fetch(img.src)
                    .then(resp => resp.blob())
                    .then(blob => {
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = img.src.split("/").pop();
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        URL.revokeObjectURL(url);
                    })
                    .catch(err => alert("Failed to download image."));
            };
        });
    });

    closeBtn.addEventListener("click", () => {
        viewer.style.display = "none";
    });
});
