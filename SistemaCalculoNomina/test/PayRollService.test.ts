import {describe, expect, it} from "vitest"
import type {IPayRollService} from "../src/domain/IPayRollService"
import {PayRollService} from "../src/services/PayRollService"

describe ("PayRollServie (implementa IPayRollService)", () =>{
    it ("Calcular correctamente sin la retención", () =>{
        const service: IPayRollService = new PayRollService()

        const salario = 2000000

        const result = service.CalcularSalarioNeto(salario)

        expect(result.salud).toBe(80000)
        expect(result.pension).toBe(80000)
        expect(result.retencion).toBe(0)
        expect(result.salarioNeto).toBe(1840000)
    })

    it ("aplica retención si el salario > 4000000", () =>{
        const service: IPayRollService = new PayRollService()

        const salario = 5000000

        const result = service.CalcularSalarioNeto(salario)

        expect(result.retencion).toBe(500000)
        expect(result.salarioNeto).toBe(4100000)
    })

    it("lanza error si salario 0", ()=>{
        const service: IPayRollService = new PayRollService()

        expect(()=> service.CalcularSalarioNeto(0)).toThrow("El salario base debe ser mayor que 0")
    })

    it("el salario neto nunca puede ser negativo", () =>{
        const service: IPayRollService = new PayRollService()

        const result = service.CalcularSalarioNeto(1)

        expect(result.salarioNeto).toBeGreaterThanOrEqual(0)
    })
});