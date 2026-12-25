package Treinos;

import java.util.ArrayList;
import java.util.Scanner;
import java.util.List;

public class inserirTreinos{
    public static void main(String []args){
        Scanner sc = new Scanner(System.in);

        int qtd_exerc;
        String nome_exer;
        int qtd_series = 0;
        int qtd_exer_serie;

        System.out.println("Digite a quantidade de exercícios desejados: ");
        qtd_exerc = sc.nextInt();
        System.out.println(qtd_exerc + " exercicio(s) realizado(s)");
        sc.nextLine();
        System.out.println("");

        for(int i = 0; i < qtd_exerc; i++){
            System.out.println("Nome exercício: ");
            nome_exer = sc.nextLine();

            System.out.println("Quantidade de series realizadas:");
            qtd_series = sc.nextInt();
            sc.nextLine();
        }   




            sc.close();
    }
}