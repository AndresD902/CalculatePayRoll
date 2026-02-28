import type {IPayRollService} from "../domain/IPayRollService"
import type {PayRollResult} from "../domain/PayRollResult"

export class PayRollService implements IPayRollService{
        CalcularSalarioNeto(salarioBase: number): PayRollResult {
            if (salarioBase <=0){
                throw new Error("El salario base debe ser mayor que 0"); 
        }
       
        const {salud, pension, retencion, salarioNeto} =
         this.CalcularDeduccionesYSalarioNeto(salarioBase)

        return {
            salarioBase,
            salud,
            pension,
            retencion,
            salarioNeto
        }
    }

        private CalcularDeduccionesYSalarioNeto(salarioBase: number) {
            const salud = salarioBase * 0.04
            const pension = salarioBase * 0.04 
            const retencion = salarioBase > 4000000 ? salarioBase * 0.10: 0
            const salarioNeto = Math.max(salarioBase - salud - pension - retencion, 0)

            return {salud, pension, retencion, salarioNeto}
        }
    }
