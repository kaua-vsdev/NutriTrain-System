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
        int qtd_exer_serie = 0;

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

            int[] repsPorSerie = new int[qtd_series];
            int[] pesoPorSerie = new int[qtd_series];

            System.out.println("Digite as repetições e o peso em cada uma delas: ");
            for(int j = 0; j < qtd_series; j++){
                System.out.println((j + 1) + "ª serie - repetições: ");//O j + 1 é para colocar serie#1
                repsPorSerie[j] = sc.nextInt();

                System.out.println((j + 1) + "ª serie - peso: ");
                pesoPorSerie[j] = sc.nextInt();
            }
            sc.nextLine();

            System.out.println("\n" + nome_exer + " (" + qtd_series + " series): " );
            for(int j = 0; j < qtd_series; j++){
                System.out.println((j + 1) + "ª serie " + repsPorSerie[j] + " - peso " + pesoPorSerie[j]);
            }

            System.out.println("");

        }   




            sc.close();
    }
}