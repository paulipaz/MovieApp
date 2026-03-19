<template>
    <div class="container py-5">
        <h2 class="my-5 text-center soft-title">Generos</h2>
        
        <!-- Formulario centrado -->
        <div class="row justify-content-center mb-5">
            <div class="col-md-8 col-lg-6">
                <GeneroForm 
                    :genero="generoSeleccionado"
                    @guardar="guardarGenero"
                />
            </div>
        </div>
        
        <!-- Listado con estilo delicado -->
        <div class="row justify-content-center">
            <div class="col-md-10 col-lg-8">
                <div class="mydiv animate-soft-bg p-4 rounded-4 shadow-sm">
                    <div class="table-responsive">
                        <table class="table table-borderless custom-table mb-0">
                            <thead>
                                <tr>
                                    <th class="text-soft-pink">Nombre</th>
                                    <th class="text-soft-pink text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="genero in generos" :key="genero.id" class="align-middle">
                                    <td class="text-soft-pink fw-semibold">{{ genero.nombre }}</td>
                                    <td class="text-center">
                                        <button class="btn btn-sm btn-white text-soft-pink me-2 fw-bold shadow-sm px-3" @click="editGenero(genero)">
                                            Editar
                                        </button>
                                        <button class="btn btn-sm btn-outline-soft fw-bold px-3" @click="removeGenero(genero.id)">
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                                <tr v-if="generos.length === 0">
                                    <td colspan="2" class="text-center text-muted py-4">No hay generos registrados</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import {
        getGeneros,
        createGenero,
        updateGenero,
        deleteGenero
    } from '../services/generoService'
    import GeneroForm from '@/components/generoForm.vue'

    const generos = ref([])
    const generoSeleccionado = ref(null)
    const isEditing = ref(false)

    const loadGeneros = async () => {
        try {
            generos.value = await getGeneros()
        } catch (error) {
            console.error('Error al cargar generos: ', error)
        }
    }
    onMounted(loadGeneros)

    const guardarGenero = async (genero) => {
        if(isEditing.value) {
            await updateGenero(generoSeleccionado.value.id, genero)
        } else {
            await createGenero(genero)
        }

        generoSeleccionado.value = null
        isEditing.value = false

        await loadGeneros()
    }

    const editGenero = (genero) => {
        generoSeleccionado.value = genero
        isEditing.value = true
    }

    const removeGenero = async (id) => {
        if (!confirm('Seguro quieres eliminar este género?')) return
        await deleteGenero(id)
        await loadGeneros()
    }
</script>

<style scoped>
.soft-title {
    color: #f08cb4;
    font-weight: 700;
    letter-spacing: 1px;
}

.mydiv {
    position: relative;
    background: linear-gradient(135deg, #fff0f6, #ffdeeb);
    z-index: 1;
    border: 1px solid rgba(240, 140, 180, 0.2);
}

.text-soft-pink {
    color: #d63384 !important;
}

.btn-white {
    background-color: white;
    border: none;
    transition: all 0.3s ease;
}

.btn-white:hover {
    background-color: #fff0f6;
    transform: translateY(-1px);
}

.btn-outline-soft {
    border: 1px solid #f08cb4;
    color: #f08cb4;
}

.btn-outline-soft:hover {
    background-color: #f08cb4;
    color: white;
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
    opacity: 0.5;
}

@keyframes SoftGradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.animate-soft-bg:after {
    content: '';
    position: absolute;
    inset: -2px;
    z-index: -1;
    background: white;
    border-radius: 1.1rem;
    filter: blur(10px);
}
</style>
