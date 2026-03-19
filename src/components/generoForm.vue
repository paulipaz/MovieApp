<template>
    <!-- Contenedor animado con estilo delicado y centrado -->
    <div class="mydiv animate-soft-bg p-4 rounded-4 shadow-sm mb-5 mx-auto" style="max-width: 500px;">
        <form @submit.prevent="submitForm">
            <h3 class="soft-subtitle mb-4 text-center">🏷️ Registro de Género</h3>
            
            <div class="mb-4">
                <label class="form-label fw-bold text-soft-pink">Nombre</label>
                <input 
                    type="text" 
                    class="form-control soft-input" 
                    v-model="nombre" 
                    required
                    placeholder="Ej: Acción, Comedia..."
                >
            </div>
            
            <div class="text-center mt-3">
                <button class="btn btn-white btn-lg px-5 fw-bold text-soft-pink shadow-sm">
                    Guardar
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
    import { ref, watch } from 'vue'

    const props = defineProps({
        genero: Object
    })

    const emit = defineEmits(['guardar'])

    const nombre = ref('')

    watch(() => props.genero, (newGenero) => {
        if(newGenero) {
            nombre.value = newGenero.nombre
        }
    })

    const resetForm = () => nombre.value = ''

    const submitForm = () => {
        emit('guardar', {
            nombre: nombre.value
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

/* Estilo para los inputs suave */
.soft-input {
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(240, 140, 180, 0.3);
    border-radius: 10px;
    color: #444;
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

/* Animación de borde delicada */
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
