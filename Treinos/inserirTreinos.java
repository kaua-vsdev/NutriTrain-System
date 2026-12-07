package Treinos;

import java.util.ArrayList;
import java.util.Scanner;
import java.util.List;

public class inserirTreinos{
    public static void main(String []args){
        Scanner sc = new Scanner(System.in);

        mainTreinos MT = new mainTreinos(null, null, null);
        
        String x;
        System.out.println("Digite a quantidade de exercicios que deseja realizar: ");
        int y = sc.nextInt();

        System.out.println("Digite quais são eles: ");
        for(int i = 0; i <= y; i++){
            x = sc.nextLine();
        }
        int ex = 0;
        System.out.println("Quantas series foram realizadas: ");
        for(int i = 0; i < y; i++){
            ex = sc.nextInt();
        }

        System.out.println("Quantidade de repetições que realizou em cada: ");
        for(int i = 0; i < ex; i++){
            int rep = sc.nextInt();
        }

        List<mainTreinos> list = new ArrayList<>();
        System.out.println("");
        for(mainTreinos MT : list){
            System.out.println(MT);
        }
    }
}