<template>
    <!-- Usamos las mismas clases de estilo que la navbar -->
    <footer class="mydiv animate-soft-bg shadow-sm mt-5">
        <div class="container h-100 d-flex align-items-center justify-content-center">
            <div class="text-center py-4">
                <small class="soft-text fw-bold">
                    Movie App - Vue + Firebase - Developed by 
                    <span class="highlight-text">Curso 0044</span>
                </small>
            </div>
        </div>
    </footer>
</template>

<script setup></script>

<style scoped>
/* Contenedor Base (Igual al Navbar) */
.mydiv {
    position: relative;
    background: linear-gradient(135deg, #fff0f6, #ffdeeb);
    border-top: 1px solid rgba(240, 140, 180, 0.2);
    z-index: 10;
}

/* Textos */
.soft-text {
    color: #f08cb4;
    letter-spacing: 0.5px;
}

.highlight-text {
    color: #d63384;
}

/* --- ANIMACIÓN (Misma lógica que la Navbar) --- */
.animate-soft-bg:before {
    content: '';
    position: absolute;
    inset: -4px;
    background: linear-gradient(120deg, #ffc0cb, #f08cb4, #ffdeeb, #f8bbd0, #e6036d, #fb0094);
    background-size: 300%;
    z-index: -1;
    animation: SoftBGgradient 12s ease infinite;
    opacity: 0.3; /* Un poco más sutil para el footer */
}

@keyframes SoftBGgradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

/* Ajuste de altura */
footer {
    min-height: 80px;
}
</style>
