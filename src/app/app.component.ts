import { Component, OnInit, ViewChild, ElementRef } from '@angular/core'; // 1. Importe o OnInit
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit { // 2. Implemente o OnInit
  // Variáveis
  chaveVerificacao: string = ''; // Agora começa vazia
  documentoVerificado: boolean = false;
  erroChave: boolean = false; // Variável para controlar o erro da chave
  
  dataNascimentoInput: string = '';
  erroData: boolean = false;
  showCertificados: boolean = false;
  dataVerificacao: string = '';

  @ViewChild('pdfModal') pdfModal!: ElementRef<HTMLDialogElement>;

  toggleCertificados(): void {
    this.showCertificados = !this.showCertificados;
  }
  // 2. Função para abrir o modal
  abrirPdf(): void {
    this.pdfModal.nativeElement.showModal();
  }

  // 3. Função para fechar o modal
  fecharModal(): void {
    this.pdfModal.nativeElement.close();
  }

  // 3. Essa função roda automaticamente quando a página carrega
  ngOnInit(): void {
    // Pega o caminho da URL. Ex: se for localhost:4200/JSBIDqLqV.V4NTA3
    // O window.location.pathname trará "/JSBIDqLqV.V4NTA3"
    // O .substring(1) remove a primeira barra, sobrando apenas a chave
    const textoDaUrl = window.location.pathname.substring(1);
    
    if (textoDaUrl) {
      this.chaveVerificacao = textoDaUrl; // Pré-preenche o campo
    }
  }

  // 4. Nova lógica de verificação
  verificarDocumento(): void {
    // Obs: No seu pdf original a chave terminava com N (NTA3N), 
    // mas deixei exatamente como você pediu (NTA3)
    const chaveCorreta = 'JSBIDqLqV.V4NTA3';

    if (this.chaveVerificacao === chaveCorreta) {
      this.documentoVerificado = true;
      this.erroChave = false; // Remove o erro se estiver certo

      const agora = new Date();
      
      const dia = String(agora.getDate()).padStart(2, '0');
      const mes = String(agora.getMonth() + 1).padStart(2, '0');
      const ano = String(agora.getFullYear()).slice(-2); // Pega os últimos 2 dígitos
      const hora = String(agora.getHours()).padStart(2, '0');
      const min = String(agora.getMinutes()).padStart(2, '0');
      const seg = String(agora.getSeconds()).padStart(2, '0');

      this.dataVerificacao = `${dia}/${mes}/${ano} às ${hora}:${min}:${seg}`;
    } else {
      this.documentoVerificado = false;
      this.erroChave = true; // Ativa a mensagem de erro
    }
  }

  // ... suas outras variáveis (chaveVerificacao, documentoVerificado, etc) ...
  
  
  dataVerificada: boolean = false; // NOVA VARIÁVEL: Controla se o botão de PDF deve aparecer

  // ... função formatarData() e verificarDocumento() continuam iguais ...

  // NOVA FUNÇÃO: Disparada ao clicar na seta ao lado do input
  verificarData(): void {
    const dataLimpa = this.dataNascimentoInput.replace(/\D/g, '');

    if (dataLimpa === '26071995') {
      this.erroData = false;
      this.abrirPdf();
    } else {
      this.erroData = true;
      this.dataVerificada = false; // Esconde o botão se errar a data
    }
  }

  

  // ... suas outras variáveis e métodos ...

  // Função para aplicar a máscara DD/MM/AAAA
  formatarData(valor: string): void {
    // 1. Remove tudo o que não for número da digitação atual
    let apenasNumeros = valor.replace(/\D/g, '');

    // 2. Trava o tamanho máximo em 8 números (DDMMAAAA)
    if (apenasNumeros.length > 8) {
      apenasNumeros = apenasNumeros.substring(0, 8);
    }

    // 3. Monta a string com as barras dependendo da quantidade de números
    let dataFormatada = apenasNumeros;
    if (apenasNumeros.length > 4) {
      // Tem mais de 4 números: formata como DD/MM/AAAA
      dataFormatada = `${apenasNumeros.substring(0, 2)}/${apenasNumeros.substring(2, 4)}/${apenasNumeros.substring(4, 8)}`;
    } else if (apenasNumeros.length > 2) {
      // Tem mais de 2 números: formata como DD/MM
      dataFormatada = `${apenasNumeros.substring(0, 2)}/${apenasNumeros.substring(2, 4)}`;
    }

    // 4. Atualiza a variável que está ligada ao input na tela
    this.dataNascimentoInput = dataFormatada;
  }
  

  // ... função abrirCertificado() continua igual ...
}