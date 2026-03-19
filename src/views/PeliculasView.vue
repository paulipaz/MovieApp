<template>
    <div class="container py-5">
        <!-- Título principal con estilo suave -->
        <h1 class="text-center my-5 soft-title display-5">Películas</h1>

        <!-- Formulario centrado y con ancho controlado -->
        <div class="row justify-content-center mb-5" v-if="isAdmin">
            <div class="col-lg-10">
                <PeliculaForm 
                    :pelicula="peliculaSeleccionada"
                    :actores="actores"
                    :generos="generos"
                    @guardar="guardarPelicula"
                />
            </div>
        </div>

        <!-- Grid de Películas -->
        <div class="row justify-content-center">
            <div class="col-md-4 col-lg-3 mb-5" v-for="pelicula in peliculas" :key="pelicula.id">
                <PeliculaCard 
                    :pelicula="pelicula"
                    @edit="editPelicula"
                    @delete="removePelicula"
                />
            </div>
            <!-- Mensaje si no hay películas -->
            <div v-if="peliculas.length === 0" class="col-12 text-center py-5">
                <p class="text-muted fs-4">No se encontraron películas disponibles.</p>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted, computed } from 'vue'
    import { useStore } from 'vuex';

    import {
        getPeliculas,
        createPelicula,
        updatePelicula,
        deletePelicula
    } from '@/services/peliculaService'

    import { getActores } from '@/services/actorService';
    import { getGeneros } from '@/services/generoService';
    import PeliculaCard from '@/components/peliculaCard.vue';
    import PeliculaForm from '@/components/peliculaForm.vue';

    const peliculas = ref([])
    const actores = ref([])
    const generos = ref([])

    const store = useStore()
    const isLogged = computed(() => !!store.state.user) // Corregido: .user en lugar de .use
    const isAdmin = computed(() => store.state.rol === 'admin')

    const peliculaSeleccionada = ref(null)
    const isEditing = ref(false)

    const loadData = async () => {
        peliculas.value = await getPeliculas()
        actores.value = await getActores()
        generos.value = await getGeneros()
        console.log(peliculas.value)
    }

    onMounted(loadData)

    const guardarPelicula = async (pelicula ) => {
        if (isEditing.value) {
            await updatePelicula(peliculaSeleccionada.value.id, pelicula)
        } else {
            await createPelicula(pelicula)
        }

        peliculaSeleccionada.value = null
        isEditing.value = false

        await loadData()
    }

    const editPelicula = (pelicula) => {
        peliculaSeleccionada.value = pelicula
        isEditing.value = true
    }

    const removePelicula = async (id) => {
        if (!confirm('Seguro quieres eliminar esta película?')) return
        await deletePelicula(id)
        await loadData()
    }
</script>

<style scoped>
/* Título principal con estilo suave y elegante */
.soft-title {
    color: #f08cb4;
    font-weight: 800;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-shadow: 2px 2px 4px rgba(240, 140, 180, 0.1);
}

/* Espaciado adicional para el contenedor de las tarjetas */
.container {
    max-width: 1200px;
}
</style>
