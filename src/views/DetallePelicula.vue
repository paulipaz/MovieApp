<template>
    <div class="container py-5" v-if="pelicula">
        <!-- Título responsivo y suave -->
        <h2 class="text-center mb-5 soft-title display-4">🍿 {{ pelicula.nombre }} 🍿</h2>
        
        <div class="row justify-content-center g-4">
            <!-- Columna de la Imagen -->
            <div class="col-12 col-md-5 col-lg-4">
                <div class="mydiv animate-soft-bg p-2 rounded-4 shadow-sm">
                    <img :src="pelicula.poster" :alt="pelicula.nombre" class="img-fluid rounded-4 w-100 shadow-sm">
                </div>
            </div>

            <!-- Columna de Información -->
            <div class="col-12 col-md-7 col-lg-6">
                <div class="mydiv animate-soft-bg p-4 rounded-4 shadow-sm h-100">
                    <p class="fs-2 mb-4 text-soft-pink">
                        <strong>Estreno:</strong> {{ pelicula.year }}
                    </p>
                    
                    <div class="mb-4">
                        <h5 class="fw-bold soft-subtitle border-bottom pb-2">Full Cast</h5>
                        <ul class="list-group list-group-flush custom-list">
                            <li v-for="actor in getNombreActores()" :key="actor" class="list-group-item bg-transparent text-dark px-0">
                                ✨ {{ actor }}
                            </li>
                        </ul>
                    </div>

                    <div class="mb-4">
                        <h5 class="fw-bold soft-subtitle border-bottom pb-2">Géneros</h5>
                        <ul class="list-group list-group-flush custom-list">
                            <li v-for="genero in getNombreGeneros()" :key="genero" class="list-group-item bg-transparent text-dark px-0">
                                🎬 {{ genero }}
                            </li>
                        </ul>
                    </div>

                    <div class="text-center text-md-start mt-auto">
                        <button @click="volver" class="btn btn-white-soft px-5 fw-bold shadow-sm">Volver</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div v-else class="container py-5 text-center">
        <div class="mydiv animate-soft-bg p-5 rounded-4 d-inline-block">
            <h5 class="soft-title display-5 mb-0">No existe la película</h5>
            <button @click="volver" class="btn btn-white-soft mt-4">Regresar</button>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router';
    import { getPeliculas } from '@/services/peliculaService';
    import { getActores } from '@/services/actorService';
    import { getGeneros } from '@/services/generoService';

    const router = useRouter()
    const route = useRoute()
    const volver = () => {
        router.back()
    }

    const pelicula = ref(null)
    const actores = ref([])
    const generos = ref([]) 

    const loadData = async () => {
        const peliculas = await getPeliculas()
        pelicula.value = peliculas.find(p => p.id === route.params.id)
        actores.value = await getActores()
        generos.value = await getGeneros()
    }

    onMounted(loadData)

    const getNombreActores = () => {
        if (!pelicula.value?.actores) return []
        return actores.value
            .filter(actor => pelicula.value.actores.includes(actor.id))
            .map(actor => actor.nombre)
    }

    const getNombreGeneros = () => {
        if (!pelicula.value?.generos) return []
        return generos.value
            .filter(genero => pelicula.value.generos.includes(genero.id))
            .map(genero => genero.nombre)
    }
</script>

<style scoped>
.soft-title {
    color: #f08cb4;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 2px;
}

.soft-subtitle {
    color: #d63384;
    letter-spacing: 1px;
}

.text-soft-pink {
    color: #d63384;
}

.mydiv {
    position: relative;
    background: linear-gradient(135deg, #fff0f6, #ffdeeb);
    z-index: 1;
    border: 1px solid rgba(240, 140, 180, 0.2);
}

.custom-list .list-group-item {
    border-color: rgba(240, 140, 180, 0.2);
    font-weight: 500;
}

.btn-white-soft {
    background-color: white;
    color: #d63384;
    border: none;
    border-radius: 10px;
    transition: all 0.3s ease;
}

.btn-white-soft:hover {
    background-color: #fff0f6;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(240, 140, 180, 0.2);
}

/* Animación de fondo */
.animate-soft-bg:before {
    content: '';
    position: absolute;
    inset: -4px;
    background: linear-gradient(120deg, #ffc0cb, #f08cb4, #ffdeeb, #f8bbd0);
    background-size: 200%;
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

/* Ajustes para móviles */
@media (max-width: 768px) {
    .soft-title { font-size: 2rem; }
    .fs-2 { font-size: 1.5rem !important; }
}
</style>
