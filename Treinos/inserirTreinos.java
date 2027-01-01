package Treinos;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Scanner;
import java.time.LocalDate; 
import java.util.ArrayList;

public class inserirTreinos{
    public static void main(String []args){
        Scanner sc = new Scanner(System.in);
         cadastrar(sc);
         sc.close(); 
    }

        public static void cadastrar(Scanner sc) {
        List<mainTreinos> listaExercicios = new ArrayList<>();

        System.out.println("Digite o tipo de treino: (Ex: Costas): ");
        String tipoTreino = sc.nextLine();

        String dataAtual = LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));

        System.out.println("Digite a quantidade de exercícios desejados: ");
        int Qtd_exerc = sc.nextInt();
        System.out.println(Qtd_exerc + " exercicio(s) realizado(s)");
        sc.nextLine();
        System.out.println("");

        for(int i = 0; i < Qtd_exerc; i++){
            mainTreinos TRN = new mainTreinos();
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

            TRN.setRepsPorSerie(repsPorSerie);
            TRN.setPesoPorSerie(pesoPorSerie);
            listaExercicios.add(TRN);

            System.out.println("\n" + TRN.getNome_exer() + " (" + TRN.getQtd_series() + " series): " );
            for(int j = 0; j < TRN.getQtd_series(); j++){
                System.out.println((j + 1) + "ª serie " + repsPorSerie[j] + " - peso " + pesoPorSerie[j]);
            }

            System.out.println("");

        }   

            ExportadorJson.salvarTreino(tipoTreino, dataAtual, listaExercicios); //Após a conclusão do for, os dados são mandados para o json do react


    }
}