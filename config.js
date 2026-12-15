// EDITE AQUI • Salve o arquivo e atualize a página para ver as mudanças.
// Mantenha as aspas, as vírgulas e os sinais de abertura e fechamento.
const config = {
  // Nome na página e na aba do navegador.
  nome: "Centro Acadêmico de Química",

  // Usuário exibido abaixo do nome. Use "" para ocultar o @.
  instagram: "@centroacademico",

  // Mensagem curta acima dos botões.
  chamada: "Clique e seja redirecionado(a)!",

  // Coloque seus arquivos na pasta imagens e escreva os nomes exatos abaixo.
  // O átomo é o logo e o favicon. A imagem da capa é o brasão da UNEAL.
  logo: "imagens/seatomo.svg",
  capa: "imagens/uneal.jpg",

  // Descrição para buscas e compartilhamento. A imagem ideal mede 1200 × 630 px.
  descricao: "WhatsApp dos discentes, calendário acadêmico de 2027, horário de Química 2027.1 e e-mails de contato da UNEAL.",
  previa: "imagens/previa.jpg",

  // Opcional. Depois de publicar, cole aqui o link completo do site com https://.
  // Se ficar vazio, o botão de compartilhar usa o endereço aberto no navegador.
  endereco: "",

  // Cores do site. Troque só os códigos entre aspas. São as variáveis do CSS.
  cores: {
    fundo: "#FFFFFF",      // Fundo da página e do círculo do logo
    marinho: "#102654",    // Botões, nome, divisor e fundo do rodapé
    destaque: "#1C407E",   // Botões quando o mouse passa por cima
    rosa: "#F48BAC",       // Detalhes da capa, divisor e rodapé
    texto: "#44536C",      // Perfil e frase de chamada
    rotulo: "#FFFFFF",     // Letras e setas dos botões
    verde: "#54E2BD",      // Ícones dos botões
    amarelo: "#FFCA44",
    coral: "#FF8176",
    azul: "#7DCBFF",
    lilas: "#C3A5FF",
  },

  // BOTÕES • Copie uma linha inteira, mude texto e link e mantenha a vírgula.
  // Para remover, apague a linha. Para reordenar, recorte e cole a linha.
  // "icone" e "cor" são opcionais. Exemplo de uma linha simples:
  // { texto: "Biblioteca", link: "https://exemplo.com/biblioteca" },
  // Ícones: whatsapp, calendario, aviso, relogio, evento, livro, grupo,
  // formulario, universidade, contato, link. Use as cores indicadas acima.
  // Troque os três endereços de exemplo pelos links reais, incluindo https://.
  // Para os quatro contatos, basta digitar o e-mail no campo link.
  // Enquanto houver um endereço de exemplo, o botão avisa que ele está pendente.
  botoes: [
    { texto: "WhatsApp dos discentes", link: "https://exemplo.com/whatsapp", icone: "whatsapp", cor: "verde" },
    { texto: "Calendário acadêmico 2027", link: "https://exemplo.com/calendario-2027", icone: "calendario", cor: "amarelo" },
    { texto: "Horário acadêmico de Química 2027.1", link: "https://exemplo.com/quimica-2027-1", icone: "relogio", cor: "azul" },
    { texto: "E-mail da coordenação", link: "quimica.campus3@uneal.edu.br", icone: "contato", cor: "rosa" },
    { texto: "E-mail da direção do campus", link: "direcao@example.com", icone: "contato", cor: "lilas" },
    { texto: "E-mail do laboratório", link: "laboratorio@example.com", icone: "contato", cor: "verde" },
    { texto: "E-mail da secretaria geral", link: "secretaria@example.com", icone: "contato", cor: "amarelo" },
  ],

  // Opcional. Cole o ID de medição do Google Analytics 4 (G-XXXXXXXXXX).
  // Com as aspas vazias, o site não carrega o Analytics nem registra cliques.
  analytics: "",
};
