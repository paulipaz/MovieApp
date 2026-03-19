<template>
    <div class="card shadow-sm mydiv animate-soft-bg border-0 rounded-4 overflow-hidden">
        <img :src="pelicula.poster" :alt="pelicula.nombre" class="card-img-top">
        <div class="card-body bg-soft-pink">
            <h5 class="card-title soft-subtitle mb-1">
                {{ pelicula.nombre }}
            </h5>
            <p class="text-soft-pink small mb-3 fw-semibold">
                {{ pelicula.year }}
            </p>
            <p class="small text-muted mb-0">
                <span class="me-3">🎭 Actores: {{ pelicula.actores ? pelicula.actores.length : 0 }}</span>
                <span>🎬 Géneros: {{ pelicula.generos ? pelicula.generos.length : 0 }}</span>
            </p>
        </div>
        <div class="card-footer text-center border-0 bg-soft-pink pb-3">
            <router-link :to="`/peliculas/${pelicula.id}`" class="btn btn-white-soft btn-sm me-2 shadow-sm">Detalles</router-link>
            <button v-if="isAdmin" @click="emit('edit', pelicula)" class="btn btn-white-soft btn-sm me-2 shadow-sm">Editar</button>
            <button v-if="isAdmin" @click="emit('delete', pelicula.id)" class="btn btn-outline-soft btn-sm shadow-sm">Eliminar</button>
        </div>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    import { useStore} from 'vuex'

    const store = useStore()
    const isAdmin = computed(() => store.state.rol === 'admin')
    const props = defineProps({
        pelicula: Object
    })

    const emit = defineEmits(['edit', 'delete'])
</script>

<style scoped>
/* --- ESTILO DELICADO --- */
.mydiv {
    position: relative;
    background: white;
    margin-bottom: 25px;
    z-index: 1;
    transition: transform 0.3s ease;
}

.mydiv:hover {
    transform: translateY(-5px);
}

.bg-soft-pink {
    background: linear-gradient(to bottom, #ffffff, #fff0f6);
}

.soft-subtitle {
    color: #d63384;
    font-weight: 700;
}

.text-soft-pink {
    color: #f08cb4;
}

/* --- BOTONES PERSONALIZADOS --- */
.btn-white-soft {
    background-color: white;
    color: #d63384;
    font-weight: bold;
    border: none;
    transition: all 0.3s ease;
}

.btn-white-soft:hover {
    background-color: #fff0f6;
    color: #f08cb4;
    transform: scale(1.05);
}

.btn-outline-soft {
    background-color: transparent;
    border: 1px solid #f08cb4;
    color: #f08cb4;
    font-weight: bold;
    transition: all 0.3s ease;
}

.btn-outline-soft:hover {
    background-color: #f08cb4;
    color: white;
}

/* --- IMAGEN --- */
.card-img-top {
    height: 380px;
    object-fit: cover;
}

/* --- ANIMACIÓN DE BORDE SUAVE --- */
.animate-soft-bg:before {
    content: '';
    position: absolute;
    left: -4px;
    top: -4px;
    background: linear-gradient(120deg, #ffc0cb, #f08cb4, #ffdeeb, #f8bbd0);
    background-size: 200%;
    width: calc(100% + 8px);
    height: calc(100% + 8px);
    z-index: -1;
    animation: SoftGradient 8s ease infinite;
    border-radius: 1.2rem;
    opacity: 0.4;
}

@keyframes SoftGradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}
</style>
