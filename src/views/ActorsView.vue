<template>
    <div class="container py-5">
        <!-- Título más suave y elegante -->
        <h2 class="text-center mb-5 soft-title">🎭 Actores</h2>

        <!-- Formulario centrado -->
        <div class="row justify-content-center mb-5">
            <div class="col-md-8 col-lg-6">
                <ActorForm
                    :actor="actorSeleccionado"
                    @guardar="guardarActor"
                />
            </div>
        </div>

        <!-- Contenedor con fondo rosado claro y bordes delicados -->
        <div class="row justify-content-center">
            <div class="col-md-10 col-lg-8">
                <div class="mydiv animate-soft-bg p-4 rounded-4 shadow-sm">
                    <h3 class="soft-subtitle mb-4">📋 Lista de Actores</h3>
                    <div class="table-responsive">
                        <table class="table table-borderless custom-table mb-0">
                            <thead>
                                <tr>
                                    <th class="text-soft-pink">Nombre</th>
                                    <th class="text-soft-pink text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="actor in actores" :key="actor.id" class="align-middle">
                                    <td class="text-soft-pink fw-semibold">{{ actor.nombre }}</td>
                                    <td class="text-center">
                                        <button 
                                            class="btn btn-sm btn-white text-soft-pink me-2 fw-bold shadow-sm" 
                                            @click="editActor(actor)"
                                        >
                                            Editar
                                        </button>
                                        <button 
                                            class="btn btn-sm btn-outline-soft fw-bold" 
                                            @click="removeActor(actor.id)"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                                <tr v-if="actores.length === 0">
                                    <td colspan="2" class="text-center text-muted py-4">
                                        No se encontraron actores registrados.
                                    </td>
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
        getActores,
        createActor,
        updateActor,
        deleteActor,
    } from '../services/actorService'
    import ActorForm from '@/components/ActorForm.vue'

    const actores = ref([])
    const actorSeleccionado = ref(null)
    const isEditing = ref(false)

    const loadActores = async () => {
        try {
            actores.value = await getActores()
        } catch (error) {
            console.error('Error al cargar Actores: ', error)
        }
    }

    onMounted(loadActores)

    const guardarActor = async (actor) => {
        try {
            if (isEditing.value) {
                await updateActor(actorSeleccionado.value.id, actor)
            } else {
                await createActor(actor)
            }
            actorSeleccionado.value = null
            isEditing.value = false
            await loadActores()
        } catch (error) {
            console.error('Error al guardar Actor: ', error)
        }
    }

    const editActor = (actor) => {
        actorSeleccionado.value = { ...actor }
        isEditing.value = true
    }

    const removeActor = async (id) => {
        if (!confirm('¿Seguro quieres eliminar este actor?')) return
        try {
            await deleteActor(id)
            await loadActores()
        } catch (error) {
            console.error('Error al eliminar Actor: ', error)
        }
    }
</script>

<style scoped>
/* Título principal fuera del contenedor */
.soft-title {
    color: #f08cb4;
    font-weight: 700;
    letter-spacing: 1px;
}

/* Contenedor principal con rosado más claro */
.mydiv {
    position: relative;
    background: linear-gradient(135deg, #fff0f6, #ffdeeb);
    z-index: 1;
    border: 1px solid rgba(240, 140, 180, 0.2);
}

.soft-subtitle {
    color: #d63384;
    font-weight: 600;
    font-size: 1.25rem;
}

/* Estilos de tabla y textos */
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

/* Animación de borde más sutil y lenta */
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

/* Brillo sutil de fondo */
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
