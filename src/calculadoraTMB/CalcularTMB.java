package calculadoraTMB;

import login.mainLogin;
import login.login;

public class CalcularTMB { 

    public static double calcular(double peso, double altura, int idade, String sexo){
        double TMB = (10 * peso) + (6.25 * altura) - (5 * idade) + 5;

        if(sexo.equalsIgnoreCase("M")){
            return TMB;
        }

        return TMB - 161;
    }
}
//Aqui acontece a conta do TMB, todos os dados informados pelo usuário pelo login foram usados para a conta TMB..