package Treinos;

public class mainTreinos{

private int qtd_exerc;
private String nome_exer;
private int qtd_series;
private int qtd_exer_serie;
private int[] repsPorSerie;
private int[] pesoPorSerie;
private String dataAtual;

public int getQtd_exerc() {
     return qtd_exerc;
}
public void setQtd_exerc(int qtd_exerc) {
     this.qtd_exerc = qtd_exerc;
}
public String getNome_exer() {
     return nome_exer;
}
public void setNome_exer(String nome_exer) {
     this.nome_exer = nome_exer;
}
public int getQtd_series() {
     return qtd_series;
}
public void setQtd_series(int qtd_series) {
     this.qtd_series = qtd_series;
}
public int getQtd_exer_serie() {
     return qtd_exer_serie;
}
public void setQtd_exer_serie(int qtd_exer_serie) {
     this.qtd_exer_serie = qtd_exer_serie;
}

public int[] getRepsPorSerie() {
        return repsPorSerie;
    }

    public void setRepsPorSerie(int[] repsPorSerie) {
        this.repsPorSerie = repsPorSerie;
    }

    public int[] getPesoPorSerie() {
        return pesoPorSerie;
    }

    public void setPesoPorSerie(int[] pesoPorSerie) {
        this.pesoPorSerie = pesoPorSerie;
    }
    
    public String getDataAtual() {
     return dataAtual;
    }
    public void setDataAtual(String dataAtual) {
     this.dataAtual = dataAtual;
    }

    

}
