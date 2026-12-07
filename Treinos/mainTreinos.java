package Treinos;

public class mainTreinos {
   private String nome_exercicio;
   private Integer qtd_series;
   private Integer qtd_rep;

   public  mainTreinos(String nome_exercicio, Integer qtd_exericio, Integer qtd_rep){
        this.nome_exercicio = nome_exercicio;
        this.qtd_series = qtd_series;
        this.qtd_rep = qtd_rep;
   }

   public String getNome_exercicio() {
    return nome_exercicio;
   }

   public void setNome_exercicio(String nome_exercicio) {
    this.nome_exercicio = nome_exercicio;
   }

   public Integer getQtd_exercicio() {
    return qtd_series;
   }

   public void setQtd_exercicio(Integer qtd_exercicio) {
    this.qtd_series = qtd_exercicio;
   }

   public Integer getQtd_rep() {
    return qtd_rep;
   }

   public void setQtd_rep(Integer qtd_rep) {
    this.qtd_rep = qtd_rep;
   }

   public void qtd_exercicios(double qtd_exercicios){
        qtd_exercicios = qtd_series * qtd_rep;
   }

   public String toString(){
    return "Você fez " + qtd_series + " series e " + qtd_rep + " repetições, totalizando " + getQtd_exercicio() + " exercicios";
   }

}
