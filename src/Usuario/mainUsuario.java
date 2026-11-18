package Usuario;

import java.util.Scanner;

import Dados.dadosUsuario;
import login.login;
import login.mainLogin;
import calculadoraTMB.CalcularTMB;

public class mainUsuario {
        public static void main(String []args){
        Scanner sc = new Scanner(System.in);
        mainLogin Usu = login.cadastrar(sc);
        if(Usu == null){
            return;
        }
        int opcao;
        String resumoDados = " ";
        do{
            System.out.println("1 - Verificar TMB");
            System.out.println("2 - Verificar dados do Usúario");
            System.out.println("3 - Sair");

             opcao = sc.nextInt();

            switch (opcao) {
             case 1:
            double tmb = CalcularTMB.calcular(
            Usu.getPeso(),
            Usu.getAltura(),
            Usu.getIdade(),
            Usu.getSexo());

    System.out.println("------- Tabela Taxa de metabolismo Basal -------");
    System.out.printf("Sua TMB é de %.2f kcal/dia%n", tmb);
                break;
            case 2: 
              resumoDados = dadosUsuario.dados(Usu.getNome(), Usu.getPeso(),Usu.getAltura(), Usu.getIdade(), Usu.getSexo());

             System.out.println("----------- Dados do usúario ----------");
             System.out.println(resumoDados);
                break;
            }

        }   while(opcao != 3);
    }
}

//Tela do usuario, todos os topicos para ele mexer serão aqui