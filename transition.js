/**
 * อนิเมชั่นเปลี่ยนหน้าต่างแบบกระแสลมพัดใบไม้
 */
(function initWindTransition() {
    const leafColors = ["#2e7d32", "#43a047", "#66bb6a", "#81c784", "#558b2f", "#9ccc65"];

    function createOverlay() {
        let overlay = document.getElementById("windOverlay");
        if (overlay) return overlay;

        overlay = document.createElement("div");
        overlay.id = "windOverlay";
        overlay.className = "wind-transition-overlay";
        overlay.setAttribute("aria-hidden", "true");

        // ม่านลม
        const sweep = document.createElement("div");
        sweep.className = "wind-sweep";
        overlay.appendChild(sweep);

        // เส้นกระแสลม
        for (let i = 0; i < 8; i++) {
            const streak = document.createElement("div");
            streak.className = "wind-streak";
            streak.style.top = `${10 + i * 11}%`;
            streak.style.width = `${180 + Math.random() * 240}px`;
            streak.style.setProperty("--dur", `${0.65 + Math.random() * 0.45}s`);
            streak.style.setProperty("--delay", `${i * 0.04}s`);
            overlay.appendChild(streak);
        }

        // ใบไม้ปลิว 26 ใบ
        for (let i = 0; i < 26; i++) {
            const leaf = document.createElement("div");
            leaf.className = "flying-leaf";
            const size = 20 + Math.floor(Math.random() * 26);
            const color = leafColors[Math.floor(Math.random() * leafColors.length)];
            leaf.style.setProperty("--top", `${Math.random() * 92}%`);
            leaf.style.setProperty("--size", `${size}px`);
            leaf.style.setProperty("--dur", `${0.75 + Math.random() * 0.55}s`);
            leaf.style.setProperty("--delay", `${Math.random() * 0.22}s`);
            leaf.style.setProperty("--wave-y", `${(Math.random() - 0.5) * 140}px`);
            leaf.style.setProperty("--end-y", `${(Math.random() - 0.5) * 160}px`);
            leaf.innerHTML = `<svg viewBox="0 0 32 32" width="100%" height="100%">
                <path d="M27 5C15 5 6 13 5 26c13-1 22-9 22-21z" fill="${color}"/>
                <path d="M6 25C12 18 19 12 26 6" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            </svg>`;
            overlay.appendChild(leaf);
        }

        document.body.appendChild(overlay);
        return overlay;
    }

    window.navigateWithWind = function (targetUrl) {
        const overlay = createOverlay();
        overlay.classList.remove("active");
        void overlay.offsetWidth; // trigger reflow
        overlay.classList.add("active");

        setTimeout(() => {
            window.location.href = targetUrl;
        }, 580);
    };

    document.addEventListener("DOMContentLoaded", createOverlay);
})();
