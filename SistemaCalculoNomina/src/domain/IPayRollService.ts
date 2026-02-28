import type {PayRollResult} from "../domain/PayRollResult"

export interface IPayRollService {
    CalcularSalarioNeto(salarioBase: number) : PayRollResult
}