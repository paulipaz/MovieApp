import { mount } from "@vue/test-utils";
import { test, expect } from "vitest";
import { createStore } from "vuex";
import Navbar from "../src/components/layout/Navbar.vue";
import router from "@/router";

test('muestra el nombre de usuariomcuando esta logeado', () => {
    const store = createStore({
        state() {
            return {
                user: {uid: "123"},
                rol: 'admin',
                userProfile: {nombre: 'Pauli'}
            }
        }

    })
    const wrapper = mount(Navbar, {
        global: {
            plugins: [store],
            stubs: ['router-link']
        }
    })
    expect(wrapper.text()).toContain("Pauli")
})
