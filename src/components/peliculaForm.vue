<template>
    <div class="mydiv animate-soft-bg p-4 rounded-4 shadow-sm mb-5">
        <form @submit.prevent="submitForm">
            <h3 class="soft-subtitle mb-4 text-center">🎬 Registro de Película</h3>
            
            <div class="mb-3">
                <label class="form-label fw-bold text-soft-pink">Nombre</label>
                <input type="text" class="form-control soft-input" v-model="nombre" required>
            </div>
            
            <div class="mb-3">
                <label class="form-label fw-bold text-soft-pink">Año</label>
                <input type="number" class="form-control soft-input" v-model.number="year" required>
            </div>
            
            <div class="mb-3">
                <label class="form-label fw-bold text-soft-pink">Poster (URL)</label>
                <input type="text" class="form-control soft-input" v-model="poster" required>
            </div>
            
            <div class="row">
                <!-- Checkboxes para Actores -->
                <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold text-soft-pink">Actores</label>
                    <div class="checkbox-container soft-input p-3">
                        <div v-for="actor in actores" :key="actor.id" class="form-check custom-check">
                            <input 
                                class="form-check-input" 
                                type="checkbox" 
                                :id="'actor-' + actor.id" 
                                :value="actor.id" 
                                v-model="actoresSeleccionados"
                            >
                            <label class="form-check-label text-dark" :for="'actor-' + actor.id">
                                {{ actor.nombre }}
                            </label>
                        </div>
                    </div>
                </div>
                
                <!-- Checkboxes para Géneros -->
                <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold text-soft-pink">Géneros</label>
                    <div class="checkbox-container soft-input p-3">
                        <div v-for="genero in generos" :key="genero.id" class="form-check custom-check">
                            <input 
                                class="form-check-input" 
                                type="checkbox" 
                                :id="'genero-' + genero.id" 
                                :value="genero.id" 
                                v-model="generosSeleccionados"
                            >
                            <label class="form-check-label text-dark" :for="'genero-' + genero.id">
                                {{ genero.nombre }}
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="text-center mt-4">
                <button class="btn btn-white btn-lg px-5 fw-bold text-soft-pink shadow-sm">
                    Guardar Película
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
    import { ref, watch } from 'vue'

    const props = defineProps({
        pelicula: Object,
        actores: Array,
        generos: Array
    })

    const emit = defineEmits(['guardar'])

    const nombre = ref('')
    const poster = ref('')
    const year = ref(null)
    const actoresSeleccionados = ref([])
    const generosSeleccionados = ref([])

    watch(() => props.pelicula, (nuevaPelicula) => {
        if(nuevaPelicula) {
            nombre.value = nuevaPelicula.nombre
            poster.value = nuevaPelicula.poster
            year.value = nuevaPelicula.year
            actoresSeleccionados.value = nuevaPelicula.actores || []
            generosSeleccionados.value = nuevaPelicula.generos || []
        } else {
            resetForm()
        }
    })

    const resetForm = () => {
        nombre.value = ''
        poster.value = ''
        year.value = null
        actoresSeleccionados.value = []
        generosSeleccionados.value = []
    }

    const submitForm = () => {
        emit('guardar', {
            nombre: nombre.value,
            poster: poster.value,
            year: year.value,
            actores: actoresSeleccionados.value,
            generos: generosSeleccionados.value
        })
        resetForm()
    }
</script>

<style scoped>
.mydiv {
    position: relative;
    background: linear-gradient(135deg, #fff0f6, #ffdeeb);
    z-index: 1;
    border: 1px solid rgba(240, 140, 180, 0.2);
}

.soft-subtitle {
    color: #d63384;
    font-weight: 700;
}

.text-soft-pink {
    color: #d63384 !important;
}

.soft-input {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(240, 140, 180, 0.3);
    border-radius: 10px;
    color: #444;
}

/* Contenedor de checkboxes con scroll si hay muchos elementos */
.checkbox-container {
    max-height: 200px;
    overflow-y: auto;
}

/* Estilo personalizado para el checkbox */
.custom-check .form-check-input:checked {
    background-color: #f08cb4;
    border-color: #f08cb4;
}

.soft-input:focus {
    background: #fff;
    border-color: #f08cb4;
    box-shadow: 0 0 0 0.25rem rgba(240, 140, 180, 0.15);
    outline: none;
}

.btn-white {
    background-color: white;
    border: none;
    transition: all 0.3s ease;
}

.btn-white:hover {
    background-color: #fff0f6;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.05);
}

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
