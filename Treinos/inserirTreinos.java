package Treinos;

import java.util.ArrayList;
import java.util.Scanner;
import java.util.List;

public class inserirTreinos{
    public static void main(String []args){
        Scanner sc = new Scanner(System.in);

        int qtd_exerc;
        String nome;

        System.out.println("Digite a quantidade de exercícios desejados: ");
        qtd_exerc = sc.nextInt();
        System.out.println(qtd_exerc + " exercicio(s) realizado(s)");
        System.out.println("");

        for(int i = 0; i < qtd_exerc; i++){
            System.out.println("Nome exercício: ");
            nome = sc.nextLine();
        }


            sc.close();
    }
}