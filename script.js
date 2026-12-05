
let perguntasHtml = [
  "1. Você está desenvolvendo um site e precisa garantir que ele seja acessível para pessoas que utilizam leitores de tela. Qual recurso do HTML é mais importante para organizar semanticamente o conteúdo?",
  "2. Qual é a principal diferença entre os métodos GET e POST utilizados em formulários HTML?",
  "3. Um desenvolvedor deseja melhorar o posicionamento de um site nos mecanismos de busca. Qual prática relacionada ao HTML contribui para isso?",
  "4. Em um formulário, qual é a finalidade da validação nativa do HTML?",
  "5. Um site possui várias páginas e você deseja manter a mesma estrutura de navegação em todas elas. Qual recurso HTML é mais adequado para representar essa área?",
  "6. Qual é o principal problema de utilizar elementos HTML de maneira incorreta, ignorando seu significado semântico?",
  "7. Você está criando um site que precisa funcionar corretamente em computadores, tablets e celulares. Qual conceito deve ser considerado na estrutura HTML?",
  "8. Qual é a função principal dos metadados presentes no cabeçalho de um documento HTML?",
  "9. Um desenvolvedor precisa incorporar um vídeo hospedado diretamente no próprio servidor ao seu site, permitindo controles de reprodução. Qual recurso HTML deve utilizar?",
  "10. Qual é a principal vantagem de separar a estrutura HTML da apresentação visual feita pelo CSS?"
];

let opcoesHtml = [
  ["A) Utilizar apenas elementos genéricos.", "B) Utilizar elementos semânticos, como cabeçalho, navegação, conteúdo principal e rodapé.", "C) Utilizar somente imagens para representar informações.", "D) Evitar títulos e descrições."],
  ["A) GET envia informações no corpo da requisição e POST pela URL.", "B) GET é utilizado exclusivamente para imagens.", "C) GET geralmente envia dados pela URL, enquanto POST envia dados no corpo da requisição.", "D) Não existe diferença entre eles."],
  ["A) Utilizar títulos hierárquicos, descrições adequadas e elementos semânticos", "B) Colocar todo o conteúdo dentro de imagens.", "C) Repetir palavras-chave excessivamente.", "D) Utilizar apenas elementos sem identificação."],
  ["A) Impedir que qualquer informação seja enviada pela internet.", "B) Verificar automaticamente determinadas condições dos campos antes do envio.", "C) Substituir completamente o banco de dados.", "D) Criar automaticamente uma conta para o usuário."],
  ["A) Elemento de navegação.", "B) Elemento de rodapé", "C) Elemento de formulário.", "D) Elemento de legenda."],
  ["A) O site deixa de funcionar obrigatoriamente.", "B) O navegador não consegue carregar imagens.", "C) Pode prejudicar acessibilidade, compreensão da estrutura e interpretação do conteúdo por mecanismos de busca.", "D) O CSS deixa de funcionar em qualquer situação."],
  ["A) Design responsivo, utilizando uma estrutura adequada e recursos de adaptação de layout.", "B) Utilizar obrigatoriamente três arquivos HTML diferentes.", "C) Impedir que o navegador redimensione a página.", "D) Criar todo o conteúdo como imagem."],
  ["A) Armazenar imagens e vídeos.", "B) Fornecer informações sobre o documento, como codificação de caracteres e configurações de visualização.", "C) Substituir o conteúdo principal da página.", "D) Controlar diretamente as animações do site."],
  ["A) Recurso de áudio.", "B) Recurso de imagem.", "C) Recurso de vídeo.", "D) Recurso de link."],
  ["A) Permitir que o HTML execute automaticamente códigos JavaScript.", "B) Facilitar a manutenção, organização e reutilização dos estilos do site.", "C) Eliminar a necessidade de utilizar HTML.", "D) Impedir que o site seja acessado por celulares."]
];

let certasHtml = [1, 2, 0, 1, 0, 2, 0, 1, 2, 1];



let perguntasJs = [
  "1. Qual palavra é usada para criar uma variável que pode mudar de valor?",
  "2. Qual operador compara o valor e também o tipo de duas variáveis?",
  "3. Qual comando mostra uma mensagem no console do navegador?",
  "4. O que um vetor (array) guarda?",
  "5. Qual é a posição do primeiro elemento de um vetor?",
  "6. Qual comando executa um bloco de código somente se uma condição for verdadeira?",
  "7. Como se chama (executa) uma função de nome somar?",
  "8. Qual comando repete um bloco de código várias vezes?",
  "9. O que o comando document.getElementById('nome') faz?",
  "10. Qual é o resultado da comparação 5 > 3 em JavaScript?"
];

let opcoesJs = [
  ["A) const", "B) let", "C) fixo", "D) static"],
  ["A) =", "B) ==", "C) ===", "D) =>"],
  ["A) console.log('Oi')", "B) print('Oi')", "C) echo 'Oi'", "D) mostrar('Oi')"],
  ["A) Apenas um número.", "B) Vários valores dentro de uma lista.", "C) Apenas imagens.", "D) Apenas funções."],
  ["A) 1", "B) -1", "C) 0", "D) 10"],
  ["A) if", "B) for", "C) var", "D) return"],
  ["A) chamar somar", "B) somar()", "C) function.somar", "D) call: somar"],
  ["A) if", "B) else", "C) for", "D) let"],
  ["A) Apaga a página.", "B) Cria um arquivo novo.", "C) Soma dois números.", "D) Busca um elemento da página pelo id."],
  ["A) true", "B) false", "C) 3", "D) Dá erro."]
];

let certasJs = [1, 2, 0, 1, 2, 0, 1, 2, 3, 0];



let perguntasCss = [
  "1. Qual é a principal função do CSS?",
  "2. Qual propriedade muda a cor do texto?",
  "3. Qual propriedade muda a cor de fundo de um elemento?",
  "4. Qual seletor é usado para escolher um elemento pelo id?",
  "5. Qual seletor é usado para escolher elementos por classe?",
  "6. Qual propriedade deixa os cantos de um elemento arredondados?",
  "7. Qual propriedade cria o espaço interno entre o conteúdo e a borda?",
  "8. Qual propriedade cria o espaço externo ao redor de um elemento?",
  "9. O que faz o comando display: none?",
  "10. Como se liga um arquivo CSS ao HTML?"
];

let opcoesCss = [
  ["A) Guardar dados em tabelas.", "B) Definir a aparência da página, como cores, fontes e layout.", "C) Executar cálculos e lógica.", "D) Consertar computadores."],
  ["A) color", "B) font-color", "C) text-style", "D) background"],
  ["A) bgcolor", "B) color", "C) background-color", "D) fundo"],
  ["A) .nome", "B) #nome", "C) *nome", "D) @nome"],
  ["A) #nome", "B) *nome", "C) &nome", "D) .nome"],
  ["A) round-corner", "B) corner", "C) border-radius", "D) border-round"],
  ["A) margin", "B) padding", "C) spacing", "D) gap"],
  ["A) margin", "B) padding", "C) border", "D) width"],
  ["A) Deixa o elemento vermelho.", "B) Aumenta o tamanho do elemento.", "C) Move o elemento para o rodapé.", "D) Esconde o elemento da página."],
  ["A) <link rel=\"stylesheet\" href=\"style.css\">", "B) <css src=\"style.css\">", "C) <style.css>", "D) <script href=\"style.css\">"]
];

let certasCss = [1, 0, 2, 1, 3, 2, 1, 0, 3, 0];



let perguntasBd = [
  "1. O que é um banco de dados?",
  "2. O que significa a sigla SQL?",
  "3. Qual comando do SQL é usado para buscar dados de uma tabela?",
  "4. Qual comando do SQL é usado para inserir um novo registro?",
  "5. O que é uma chave primária?",
  "6. Para que serve uma chave estrangeira?",
  "7. Qual comando do SQL apaga registros de uma tabela?",
  "8. O que significa a sigla DER?",
  "9. Qual é o objetivo da Terceira Forma Normal (3FN)?",
  "10. Qual cláusula do SQL filtra os resultados de uma consulta?"
];

let opcoesBd = [
  ["A) Um programa para editar fotos.", "B) Um conjunto organizado de dados armazenados.", "C) Um tipo de monitor.", "D) Uma linguagem de estilo."],
  ["A) Linguagem de Consulta Estruturada.", "B) Sistema de Link Quente.", "C) Simples Quadro de Layout.", "D) Servidor de Qualquer Lugar."],
  ["A) INSERT", "B) DELETE", "C) SELECT", "D) UPDATE"],
  ["A) SELECT", "B) INSERT", "C) DROP", "D) ORDER"],
  ["A) Um campo que pode se repetir.", "B) Um tipo de gráfico.", "C) A senha do banco de dados.", "D) Um campo que identifica cada registro de forma única."],
  ["A) Apagar uma tabela.", "B) Fazer uma cópia do banco.", "C) Ligar uma tabela a outra, usando a chave primária dela.", "D) Criptografar os dados."],
  ["A) DELETE", "B) SHOW", "C) JOIN", "D) VIEW"],
  ["A) Dispositivo Externo de Rede.", "B) Diagrama de Entidade e Relacionamento.", "C) Dados Enviados Rapidamente.", "D) Driver de Escrita Remota."],
  ["A) Reduzir a repetição de dados e organizar melhor as tabelas.", "B) Deixar o banco mais lento.", "C) Aumentar a repetição de dados.", "D) Apagar todas as tabelas."],
  ["A) ORDER BY", "B) INSERT", "C) WHERE", "D) TABLE"]
];

let certasBd = [1, 0, 2, 1, 3, 2, 0, 1, 0, 2];


let perguntasHw = [
  "1. Qual componente é considerado o \"cérebro\" do computador?",
  "2. Para que serve a pasta térmica?",
  "3. Qual é o primeiro cuidado antes de abrir um computador para fazer manutenção?",
  "4. Para que serve a memória RAM?",
  "5. Qual componente fornece energia elétrica para as peças do computador?",
  "6. Qual é a função do cooler?",
  "7. Qual cuidado ajuda a evitar danos causados por eletricidade estática?",
  "8. O computador liga, mas o monitor fica sem imagem. O que verificar primeiro?",
  "9. Qual é uma diferença entre SSD e HD?",
  "10. Qual é a função da placa-mãe?"
];

let opcoesHw = [
  ["A) Fonte de alimentação.", "B) Processador (CPU).", "C) Gabinete.", "D) Teclado."],
  ["A) Colar o processador na placa-mãe.", "B) Deixar o computador mais barulhento.", "C) Melhorar a passagem de calor entre o processador e o cooler.", "D) Aumentar a memória RAM."],
  ["A) Desligar o computador e tirar o cabo da tomada.", "B) Abrir com ele ligado.", "C) Molhar as peças para limpar.", "D) Tirar a bateria da CMOS e jogar fora."],
  ["A) Guardar arquivos para sempre.", "B) Guardar temporariamente os dados dos programas que estão em uso.", "C) Resfriar o processador.", "D) Fornecer energia."],
  ["A) Placa-mãe.", "B) Cooler.", "C) Memória RAM.", "D) Fonte de alimentação."],
  ["A) Resfriar componentes, como o processador.", "B) Aumentar a velocidade da internet.", "C) Guardar arquivos.", "D) Ligar o monitor."],
  ["A) Mexer nas peças andando descalço no tapete.", "B) Usar pulseira antiestática ou tocar numa parte metálica do gabinete antes.", "C) Usar luvas de lã.", "D) Molhar as mãos."],
  ["A) Formatar o computador.", "B) Comprar um computador novo.", "C) O cabo de vídeo e a conexão com o monitor.", "D) Trocar o teclado."],
  ["A) São exatamente iguais.", "B) O SSD só guarda músicas.", "C) O HD é sempre mais rápido.", "D) O SSD usa memória flash, sem partes móveis, e costuma ser mais rápido."],
  ["A) Conectar os componentes e permitir que eles conversem entre si.", "B) Resfriar o processador.", "C) Mostrar imagens na tela.", "D) Guardar os arquivos do usuário."]
];

let certasHw = [1, 2, 0, 1, 3, 0, 1, 2, 3, 0];


let perguntasSo = [
  "1. O que é um sistema operacional?",
  "2. Qual destes é um sistema operacional?",
  "3. Qual sistema operacional é de código aberto e tem o pinguim Tux como mascote?",
  "4. Para que serve o Gerenciador de Tarefas do Windows?",
  "5. O que é um driver?",
  "6. O que é o kernel?",
  "7. Qual sistema de arquivos é o padrão do Windows atual?",
  "8. Qual sistema operacional é usado nos iPhones?",
  "9. Por que é importante manter o sistema operacional atualizado?",
  "10. Qual comando do terminal do Linux lista os arquivos de uma pasta?"
];

let opcoesSo = [
  ["A) Um programa que controla o hardware e permite rodar os outros programas.", "B) Um tipo de memória.", "C) Um site de busca.", "D) Um cabo de rede."],
  ["A) Google Chrome", "B) Windows", "C) Word", "D) Photoshop"],
  ["A) Windows", "B) macOS", "C) Linux", "D) iOS"],
  ["A) Editar fotos.", "B) Criar planilhas.", "C) Navegar na internet.", "D) Ver e encerrar os programas que estão em execução."],
  ["A) Um tipo de cabo.", "B) Um programa que permite ao sistema se comunicar com um dispositivo, como impressora ou placa de vídeo.", "C) Um jogo.", "D) Uma senha."],
  ["A) Um tipo de teclado.", "B) Um antivírus.", "C) O núcleo do sistema, que controla memória, processos e dispositivos.", "D) Uma rede social."],
  ["A) NTFS", "B) HTML", "C) JPG", "D) SQL"],
  ["A) Android", "B) iOS", "C) Windows 95", "D) BIOS"],
  ["A) Para o computador ficar mais lento.", "B) Para apagar os arquivos do usuário.", "C) Para trocar a cor da tela.", "D) Para corrigir falhas de segurança e melhorar o funcionamento."],
  ["A) ls", "B) show", "C) open", "D) list"]
];

let certasSo = [0, 1, 2, 3, 1, 2, 0, 1, 3, 0];



let perguntas = [];
let opcoes = [];
let certas = [];
let tipoAtual = "";

let atual = 0;
let pontos = 0;
let respondeu = false;

let botoes = document.getElementsByClassName("opcao");
let inicio = document.getElementById("inicio");
let quiz = document.getElementById("quiz");
let fim = document.getElementById("fim");
let proximaBotao = document.getElementById("proxima");
let mensagem = document.getElementById("mensagem");



function abrirSimulado(tipo) {
  tipoAtual = tipo;

  if (tipo == "html") {
    perguntas = perguntasHtml;
    opcoes = opcoesHtml;
    certas = certasHtml;
    document.getElementById("nomeSimulado").innerText = "Simulado de HTML";
  } else if (tipo == "css") {
    perguntas = perguntasCss;
    opcoes = opcoesCss;
    certas = certasCss;
    document.getElementById("nomeSimulado").innerText = "Simulado de CSS";
  } else if (tipo == "js") {
    perguntas = perguntasJs;
    opcoes = opcoesJs;
    certas = certasJs;
    document.getElementById("nomeSimulado").innerText = "Simulado de JavaScript";
  } else if (tipo == "bd") {
    perguntas = perguntasBd;
    opcoes = opcoesBd;
    certas = certasBd;
    document.getElementById("nomeSimulado").innerText = "Simulado de Banco de Dados";
  } else if (tipo == "hw") {
    perguntas = perguntasHw;
    opcoes = opcoesHw;
    certas = certasHw;
    document.getElementById("nomeSimulado").innerText = "Simulado de Manutenção de Hardware";
  } else {
    perguntas = perguntasSo;
    opcoes = opcoesSo;
    certas = certasSo;
    document.getElementById("nomeSimulado").innerText = "Simulado de Sistemas Operacionais";
  }

  atual = 0;
  pontos = 0;

  abrirPalco();
  fim.style.display = "none";
  quiz.style.display = "block";

  mostrarPergunta();
}

function mostrarPergunta() {
  respondeu = false;

  document.getElementById("numero").innerText = "Pergunta " + (atual + 1) + " de 10";
  document.getElementById("pergunta").innerText = perguntas[atual];

  for (let i = 0; i < 4; i++) {
    botoes[i].innerText = opcoes[atual][i];
    botoes[i].className = "opcao";
    botoes[i].disabled = false;
  }

  mensagem.innerText = "";
  proximaBotao.style.display = "none";
}

function escolher(numero) {
  if (respondeu == true) {
    return;
  }
  respondeu = true;

  if (numero == certas[atual]) {
    pontos = pontos + 1;
    botoes[numero].className = "opcao certa";
    mensagem.innerText = "Acertou!";
  } else {
    botoes[numero].className = "opcao errada";
    botoes[certas[atual]].className = "opcao certa";
    mensagem.innerText = "Errou!";
  }

  for (let i = 0; i < 4; i++) {
    botoes[i].disabled = true;
  }

  if (atual == 9) {
    proximaBotao.innerText = "Ver resultado";
  } else {
    proximaBotao.innerText = "Próxima";
  }
  proximaBotao.style.display = "inline-block";
}

function proxima() {
  atual = atual + 1;

  if (atual < 10) {
    mostrarPergunta();
  } else {
    quiz.style.display = "none";
    fim.style.display = "block";
    document.getElementById("nota").innerText = "Você acertou " + pontos + " de 10!";
    salvarNota(tipoAtual, pontos);
  }
}

function reiniciar() {
  abrirSimulado(tipoAtual);
}

function voltar() {
  fecharPalco();
}
