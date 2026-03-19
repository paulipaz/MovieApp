import { describe, test, expect } from 'vitest'
import store from "../src/store" 

describe('Vuex Store', () => {
    test("setUser guarda el usuario en el estado", () => {
        const user = { uid: "123", email: "usuario.test@mail.com" }

        store.commit('setUser', user)
        expect(store.state.user).toEqual(user)
    })
})