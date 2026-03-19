<template>
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-md-5 col-lg-4">
                <!-- Título suave fuera del contenedor -->
                <h2 class="mb-5 text-center soft-title">Registrar</h2>
                
                <!-- Contenedor animado delicado -->
                <div class="mydiv animate-soft-bg p-4 rounded-4 shadow-sm">
                    <form @submit.prevent="registrar">
                        <div class="mb-3">
                            <label class="form-label fw-bold text-soft-pink">Nombre</label>
                            <input 
                                type="text" 
                                class="form-control soft-input" 
                                v-model="nombre" 
                                required
                                placeholder="Tu nombre"
                            >
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-bold text-soft-pink">Email</label>
                            <input 
                                type="email" 
                                class="form-control soft-input" 
                                v-model="email" 
                                required
                                placeholder="tu@email.com"
                            >
                        </div>
                        <div class="mb-5">
                            <label class="form-label fw-bold text-soft-pink">Password</label>
                            <input 
                                type="password" 
                                class="form-control soft-input" 
                                v-model="password" 
                                required
                                placeholder="********"
                            >
                        </div>
                        <button class="btn btn-white-soft w-100 fw-bold py-2 shadow-sm">
                            Registrar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import { useStore } from 'vuex';
    import { useRouter } from 'vue-router';
    import { register, getUserRol } from '@/services/authService';

    const store = useStore()
    const router = useRouter()

    const nombre = ref('')
    const email = ref('')
    const password = ref('')

    const registrar = async () => {
        try {
            const user = await register(
                email.value,
                password.value,
                nombre.value
            )

            store.commit('setUser', user)

            const rol = await getUserRol(user.uid)

            store.commit('setRol', rol)

            router.push('/peliculas')
        } catch (error) {
            alert(error.message)
        }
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

/* Inputs suaves */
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

/* Botón personalizado */
.btn-white-soft {
    background-color: white;
    color: #d63384;
    border: none;
    transition: all 0.3s ease;
    border-radius: 10px;
}

.btn-white-soft:hover {
    background-color: #fff0f6;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(240, 140, 180, 0.2);
}

/* Animación de borde sutil */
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
</style>
