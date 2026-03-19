<template>
    <nav class="navbar navbar-expand-lg mydiv animate-soft-bg shadow-sm mb-5" data-bs-theme="light">
        <div class="container py-1">
            <!-- Logo Circular y Título -->
            <router-link class="navbar-brand d-flex align-items-center" to="/peliculas">
                <img src="@/assets/img/logo.png" alt="Logo" class="logo-img me-2 shadow-sm">
                <span class="soft-title-nav fw-bold">Películas Favoritas</span>
            </router-link>

            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                <!-- Enlaces Principales -->
                <div class="navbar-nav mx-auto">
                    <router-link class="nav-link soft-link mx-2" to="/peliculas">Películas</router-link>
                    <router-link v-if="isAdmin" class="nav-link soft-link mx-2" to="/actors">Actores</router-link>
                    <router-link v-if="isAdmin" class="nav-link soft-link mx-2" to="/generos">Género</router-link>
                </div>

                <!-- Sesión de Usuario -->
                <div class="navbar-nav ms-auto align-items-center">
                    <template v-if="!user">
                        <router-link to="/login" class="nav-link soft-link me-2">Login</router-link>
                        <router-link to="/register" class="btn btn-white-soft btn-sm fw-bold px-3">Register</router-link>
                    </template>
                    <template v-else>
                        <span class="nav-link text-soft-pink me-3">
                            <small>Bienvenido:</small> <strong>{{ nombre }}</strong>
                        </span>
                        <button @click="cerrarSesion" class="btn btn-outline-soft btn-sm fw-bold px-3">
                            Cerrar Sesión
                        </button>
                    </template>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
    import { computed } from 'vue'
    import { useStore} from 'vuex'
    import { useRouter} from 'vue-router'
    import { logout } from '@/services/authService'

    const store = useStore()
    const router = useRouter()

    const user = computed(() => store.state.user)
    const isAdmin = computed(() => store.state.rol === 'admin')

    const nombre = computed(() => {
        return store.state.userProfile?.nombre || ''
    })

    const cerrarSesion = async () => {
        await logout()
        store.commit('logout')
        router.push('/login')
    }
</script>

<style scoped>
/* Contenedor Base con Gradiente Suave */
.mydiv {
    position: relative;
    background: linear-gradient(135deg, #fff0f6, #ffdeeb);
    border-bottom: 1px solid rgba(240, 140, 180, 0.2);
    z-index: 10;
}

/* Estilo del Logo */
.logo-img {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid white;
}

/* Textos y Enlaces */
.soft-title-nav {
    color: #d63384;
    letter-spacing: 0.5px;
}

.soft-link {
    color: #f08cb4 !important;
    font-weight: 600;
    transition: color 0.3s ease;
}

.soft-link:hover, .router-link-active {
    color: #d63384 !important;
}

.text-soft-pink {
    color: #d63384;
}

/* Botones */
.btn-white-soft {
    background-color: white;
    color: #d63384;
    border: none;
    transition: all 0.3s ease;
}

.btn-white-soft:hover {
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

/* --- ANIMACIÓN DEL MARGEN (Manteniendo tu lógica original pero suavizada) --- */
.animate-soft-bg:before {
    content: '';
    position: absolute;
    inset: -4px;
    background: linear-gradient(120deg, #ffc0cb, #f08cb4, #ffdeeb, #f8bbd0, #e6036d, #fb0094);
    background-size: 300%;
    z-index: -1;
    animation: SoftBGgradient 12s ease infinite;
    opacity: 0.4;
}

@keyframes SoftBGgradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

/* Ajuste Responsivo */
@media (max-width: 991px) {
    .navbar-collapse {
        background: white;
        padding: 1rem;
        border-radius: 15px;
        margin-top: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
}
</style>
