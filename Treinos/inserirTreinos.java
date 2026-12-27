package Treinos;

import java.util.Scanner;

public class inserirTreinos{
    public static void main(String []args){
        Scanner sc = new Scanner(System.in);

        mainTreinos TRN = new mainTreinos();

        System.out.println("Digite a quantidade de exercícios desejados: ");
        TRN.setQtd_exerc(sc.nextInt());
        System.out.println(TRN.getQtd_exerc() + " exercicio(s) realizado(s)");
        sc.nextLine();
        System.out.println("");

        for(int i = 0; i < TRN.getQtd_exerc(); i++){
            System.out.println("Nome exercício: ");
            TRN.setNome_exer(sc.nextLine());

            System.out.println("Quantidade de series realizadas:");
            TRN.setQtd_series(sc.nextInt());

            int[] repsPorSerie = new int[TRN.getQtd_series()];
            int[] pesoPorSerie = new int[TRN.getQtd_series()];

            System.out.println("Digite as repetições e o peso em cada uma delas: ");
            for(int j = 0; j < TRN.getQtd_series(); j++){
                System.out.println((j + 1) + "ª serie - repetições: ");//O j + 1 é para colocar serie#1
                repsPorSerie[j] = sc.nextInt();

                System.out.println((j + 1) + "ª serie - peso: ");
                pesoPorSerie[j] = sc.nextInt();
            }
            sc.nextLine();

            System.out.println("\n" + TRN.getNome_exer() + " (" + TRN.getQtd_series() + " series): " );
            for(int j = 0; j < TRN.getQtd_series(); j++){
                System.out.println((j + 1) + "ª serie " + repsPorSerie[j] + " - peso " + pesoPorSerie[j]);
            }

            System.out.println("");

        }   

            sc.close();
    }
}