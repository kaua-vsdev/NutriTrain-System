package Treinos;

import java.io.FileWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;

public class ExportadorJson {

    public static void salvarTreino(String tipo, String data, List<mainTreinos> exercicios) {
        StringBuilder json = new StringBuilder();

        json.append("{\n");
        json.append("  \"tipo\": \"").append(escapar(tipo)).append("\",\n");
        json.append("  \"data\": \"").append(escapar(data)).append("\",\n");
        json.append("  \"exercicios\": [\n");

        for (int i = 0; i < exercicios.size(); i++) {
            mainTreinos ex = exercicios.get(i);
            int[] pesos = ex.getPesoPorSerie();
            int[] reps = ex.getRepsPorSerie();

            json.append("    {\n");
            json.append("      \"nome\": \"").append(escapar(ex.getNome_exer())).append("\",\n");
            json.append("      \"series\": [\n");

            for (int j = 0; j < ex.getQtd_series(); j++) {
                json.append("        { \"peso\": ")
                    .append(pesos[j])
                    .append(", \"reps\": ")
                    .append(reps[j])
                    .append(" }");

                if (j < ex.getQtd_series() - 1) {
                    json.append(",");
                }
                json.append("\n");
            }

            json.append("      ]\n");
            json.append("    }");

            if (i < exercicios.size() - 1) {
                json.append(",");
            }
            json.append("\n");
        }

        json.append("  ]\n");
        json.append("}\n");

        String caminho = "nutritrain-front/public/treino.json";

        try (FileWriter writer = new FileWriter(caminho, StandardCharsets.UTF_8)) {
            writer.write(json.toString());
            System.out.println("Treino salvo para o React em: " + caminho);
        } catch (IOException e) {
            System.out.println("Erro ao salvar JSON: " + e.getMessage());
        }
    }

    // Evita quebrar o JSON se o usuário digitar aspas no nome do exercício
    private static String escapar(String texto) {
        if (texto == null) return "";
        return texto.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
