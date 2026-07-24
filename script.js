/* Cardápio */
const cardapio = {
  0: [ // Segunda
    { id:'s01', nome:'Frango Grelhado', desc:'Arroz, feijão tropeiro, frango grelhado e salada', preco:18.90, img:'assets/imagens/frango.jpg' },
    { id:'s02', nome:'Peixe ao Molho', desc:'Arroz branco, peixe ao molho de camarão e legumes', preco:22.90, img:'assets/imagens/peixe.jpg' },
    { id:'s03', nome:'Carne Moída', desc:'Arroz, feijão carioca, carne moída acebolada e couve', preco:17.90, img:'assets/imagens/carne.jpg' }
  ],
  1: [ // Terça
    { id:'t01', nome:'Bife à Parmegiana', desc:'Arroz, purê de batata, parmegiana e salada', preco:24.90, img:'assets/imagens/parmegiana.jpg' },
    { id:'t02', nome:'Feijoada Completa', desc:'Arroz, feijão preto, linguiça, carne seca, couve e farofa', preco:21.90, img:'assets/imagens/feijoada.jpg' },
    { id:'t03', nome:'Strogonoff de Frango', desc:'Arroz, batata palha e strogonoff cremoso', preco:19.90, img:'assets/imagens/strogonoff.jpg' }
  ],
  2: [ // Quarta
    { id:'q01', nome:'Escondidinho', desc:'Carne seca, purê de mandioca gratinado e salada', preco:20.90, img:'assets/imagens/escondidinho.jpg' },
    { id:'q02', nome:'Frango à Passarinho', desc:'Arroz, feijão, frango à passarinho e vinagrete', preco:18.90, img:'assets/imagens/passarinho.jpg' },
    { id:'q03', nome:'Moqueca de Peixe', desc:'Arroz branco, moqueca, arroz à pimenta e pirão', preco:23.90, img:'assets/imagens/moqueca.jpg' }
  ],
  3: [ // Quinta
    { id:'qui01', nome:'Picanha na Chapa', desc:'Arroz, vinagrete, arroz à pimenta e picanha', preco:29.90, img:'assets/imagens/picanha.jpg' },
    { id:'qui02', nome:'Tutu de Feijão', desc:'Arroz, tutu de feijão, carne de sol e couve', preco:19.90, img:'assets/imagens/tutu.jpg' },
    { id:'qui03', nome:'Sobrecoxa Assada', desc:'Arroz, feijão fradinho, sobrecoxa e farofa', preco:17.90, img:'assets/imagens/sobrecoxa.jpg' }
  ],
  4: [ // Sexta
    { id:'sex01', nome:'Salmão ao Molho', desc:'Arroz integral, brócolis e salmolho cremoso', preco:27.90, img:'assets/imagens/salmao.jpg' },
    { id:'sex02', nome:'Risoto de Camarão', desc:'Risoto cremoso com camarão grelhado', preco:25.90, img:'assets/imagens/risoto.jpg' },
    { id:'sex03', nome:'Lombo de Porco', desc:'Arroz, feijão, lombo assado e purê de batata', preco:21.90, img:'assets/imagens/lombo.jpg' }
  ]
};

const nomesDias = ['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira'];
let diaAtual = 0;
let carrinho = [];

/* Renderizar pratos */
function renderizarPratos(dia) {
  const container = document.getElementById('pratosContainer');
  const pratos = cardapio[dia];
  container.innerHTML = `<h3 class="dia-titulo">${nomesDias[dia]}</h3>`;
  pratos.forEach(p => {
    const itemCarrinho = carrinho.find(c => c.id === p.id);
    const qty = itemCarrinho ? itemCarrinho.qty : 0;
    container.innerHTML += `
      <div class="prato-card" id="card-${p.id}">
        <img src="${p.img}" alt="${p.nome}" class="prato-img" onerror="this.style.background='rgba(255,107,53,0.15)'">
        <div class="prato-info">
          <div class="prato-nome">${p.nome}</div>
          <div class="prato-desc">${p.desc}</div>
          <div class="prato-preco">R$ ${p.preco.toFixed(2).replace('.',',')}</div>
        </div>
        ${qty === 0 ?
          `<button class="prato-add" onclick="adicionarItem('${p.id}')"><i class="fas fa-plus"></i></button>` :
          `<div class="prato-qty">
            <button class="qty-btn" onclick="diminuirItem('${p.id}')">-</button>
            <span class="qty-num">${qty}</span>
            <button class="qty-btn" onclick="adicionarItem('${p.id}')">+</button>
          </div>`
        }
      </div>`;
  });
}

/* Mudar dia */
function mudarDia(dia) {
  diaAtual = dia;
  document.querySelectorAll('.dia-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === dia);
  });
  renderizarPratos(dia);
}

/* Adicionar item */
function adicionarItem(id) {
  const prato = Object.values(cardapio).flat().find(p => p.id === id);
  const existente = carrinho.find(c => c.id === id);
  if (existente) {
    existente.qty++;
  } else {
    carrinho.push({ ...prato, qty: 1, dia: nomesDias[diaAtual] });
  }
  atualizarCarrinho();
  renderizarPratos(diaAtual);
}

/* Diminuir item */
function diminuirItem(id) {
  const item = carrinho.find(c => c.id === id);
  if (item) {
    item.qty--;
    if (item.qty <= 0) carrinho = carrinho.filter(c => c.id !== id);
  }
  atualizarCarrinho();
  renderizarPratos(diaAtual);
}

/* Remover item */
function removerItem(id) {
  carrinho = carrinho.filter(c => c.id !== id);
  atualizarCarrinho();
  renderizarPratos(diaAtual);
}

/* Atualizar carrinho */
function atualizarCarrinho() {
  const count = carrinho.reduce((s, c) => s + c.qty, 0);
  const total = carrinho.reduce((s, c) => s + (c.preco * c.qty), 0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = count;
  countEl.classList.toggle('show', count > 0);
  document.getElementById('carrinhoTotal').textContent = `R$ ${total.toFixed(2).replace('.',',')}`;

  const itemsEl = document.getElementById('carrinhoItems');
  if (carrinho.length === 0) {
    itemsEl.innerHTML = '<p style="text-align:center;color:#aaa;padding:20px;">Seu carrinho está vazio</p>';
  } else {
    itemsEl.innerHTML = carrinho.map(c => `
      <div class="carrinho-item">
        <div class="carrinho-item-info">
          <div class="carrinho-item-nome">${c.qty}x ${c.nome}</div>
          <div class="carrinho-item-dia">${c.dia}</div>
        </div>
        <span class="carrinho-item-preco">R$ ${(c.preco * c.qty).toFixed(2).replace('.',',')}</span>
        <button class="carrinho-item-remove" onclick="removerItem('${c.id}')"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
  }
}

/* Abrir/Fechar carrinho */
function abrirCarrinho() {
  atualizarCarrinho();
  document.getElementById('carrinhoModal').classList.add('active');
}
function fecharCarrinho() {
  document.getElementById('carrinhoModal').classList.remove('active');
}

/* Finalizar pedido Pix */
function finalizarPedido() {
  if (carrinho.length === 0) { alert('Adicione itens ao carrinho!'); return; }
  const total = carrinho.reduce((s, c) => s + (c.preco * c.qty), 0);
  document.getElementById('pixValor').textContent = `R$ ${total.toFixed(2).replace('.',',')}`;
  fecharCarrinho();
  document.getElementById('pixModal').classList.add('active');
}
function fecharPix() {
  document.getElementById('pixModal').classList.remove('active');
}

/* Enviar WhatsApp */
function enviarWhatsApp() {
  const total = carrinho.reduce((s, c) => s + (c.preco * c.qty), 0);
  const obs = document.getElementById('obsPedido').value;
  const endereco = document.getElementById('enderecoPedido').value;
  let msg = `*NOVO PEDIDO - Sabor & Cia*\n\n`;
  carrinho.forEach(c => {
    msg += `${c.qty}x ${c.nome} - ${c.dia} - R$ ${(c.preco * c.qty).toFixed(2).replace('.',',')}\n`;
  });
  msg += `\n*Total: R$ ${total.toFixed(2).replace('.',',')}*`;
  if (obs) msg += `\n\nObs: ${obs}`;
  if (endereco) msg += `\n\n*Entrega:* ${endereco}`;
  msg += `\n\nPagamento: Pix - Contato: contato@saborcia.com.br`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

/* Imprimir pedido */
function imprimirPedido() {
  if (carrinho.length === 0) { alert('Adicione itens ao carrinho!'); return; }
  const total = carrinho.reduce((s, c) => s + (c.preco * c.qty), 0);
  const obs = document.getElementById('obsPedido').value;
  const endereco = document.getElementById('enderecoPedido').value;
  const agora = new Date();
  const hora = agora.toLocaleTimeString('pt-BR');
  const data = agora.toLocaleDateString('pt-BR');
  const numPedido = Math.floor(Math.random() * 9000) + 1000;

  let html = `
    <div class="print-area">
      <h2 style="text-align:center;font-family:monospace;">SABOR & CIA</h2>
      <p style="text-align:center;font-family:monospace;">Pedido #${numPedido}</p>
      <p style="text-align:center;font-family:monospace;">${data} ${hora}</p>
      <hr style="border:1px dashed #000;">
      <h3 style="font-family:monospace;">ITENS:</h3>
  `;
  carrinho.forEach(c => {
    html += `<p style="font-family:monospace;">${c.qty}x ${c.nome} (${c.dia}) - R$ ${(c.preco * c.qty).toFixed(2).replace('.',',')}</p>`;
  });
  html += `<hr style="border:1px dashed #000;">`;
  html += `<p style="font-size:18px;font-weight:bold;font-family:monospace;">TOTAL: R$ ${total.toFixed(2).replace('.',',')}</p>`;
  if (obs) html += `<p style="font-family:monospace;"><b>OBS:</b> ${obs}</p>`;
  if (endereco) html += `<p style="font-family:monospace;"><b>ENTREGA:</b> ${endereco}</p>`;
  html += `<p style="font-family:monospace;"><b>PAGAMENTO:</b> PIX - APROVADO</p>`;
  html += `<hr style="border:1px dashed #000;">`;
  html += `<p style="text-align:center;font-family:monospace;font-size:10px;">*** COPIA PARA PRODUÇÃO ***</p>`;
  html += `</div>`;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  win.print();
}

/* Pagamento aprovado - imprime para produção */
function pagamentoAprovado() {
  if (carrinho.length === 0) return;
  fecharPix();
  imprimirPedido();
  carrinho = [];
  document.getElementById('obsPedido').value = '';
  document.getElementById('enderecoPedido').value = '';
  atualizarCarrinho();
  renderizarPratos(diaAtual);
  document.getElementById('pedidoEnviado').classList.add('active');
}

/* Novo pedido */
function novoPedido() {
  carrinho = [];
  document.getElementById('obsPedido').value = '';
  document.getElementById('enderecoPedido').value = '';
  fecharPix();
  atualizarCarrinho();
  renderizarPratos(diaAtual);
}

/* Fechar pedido enviado */
function fecharPedidoEnviado() {
  document.getElementById('pedidoEnviado').classList.remove('active');
}

/* Init */
renderizarPratos(0);