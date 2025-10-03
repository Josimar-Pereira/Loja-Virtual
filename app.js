const app = document.getElementById('app');
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function salvarCarrinho() {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function adicionarAoCarrinho(produto) {
  carrinho.push(produto);
  salvarCarrinho();
  alert(`${produto.title} adicionado ao carrinho!`);
}

function removerItem(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  renderCarrinho();
}

function finalizarCompra() {
  alert('Compra finalizada com sucesso!');
  carrinho = [];
  salvarCarrinho();
  renderCarrinho();
}

function renderCarrinho() {
  if (carrinho.length === 0) {
    app.innerHTML = `<h2>Seu Carrinho</h2><p>Está vazio.</p>`;
    return;
  }

  app.innerHTML = `
    <h2>Seu Carrinho</h2>
    <ul class="list-group mb-3">
      ${carrinho.map((item, index) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          ${item.title}
          <span>R$ ${item.price}</span>
          <button class="btn btn-sm btn-danger" onclick="removerItem(${index})">Remover</button>
        </li>
      `).join('')}
    </ul>
    <button class="btn btn-success" onclick="finalizarCompra()">Finalizar Compra</button>
  `;
}

const routes = {
  home: () => {
    app.innerHTML = `
      <div class="text-center">
        <h1>Bem-vindo à Loja Virtual</h1>
        <p>Confira nossos produtos incríveis!</p>
      </div>
    `;
  },
  produtos: () => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        app.innerHTML = '<div class="row">' + data.map(product => {
          const json = encodeURIComponent(JSON.stringify(product));
          return `
            <div class="col-md-4">
              <div class="card">
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body">
                  <h5 class="card-title">${product.title}</h5>
                  <p class="card-text">R$ ${product.price}</p>
                  <button class="btn btn-primary" data-product="${json}">Comprar</button>
                </div>
              </div>
            </div>
          `;
        }).join('') + '</div>';

        document.querySelectorAll('[data-product]').forEach(btn => {
          btn.addEventListener('click', () => {
            try {
              const produto = JSON.parse(decodeURIComponent(btn.getAttribute('data-product')));
              adicionarAoCarrinho(produto);
            } catch (e) {
              console.error('Erro ao adicionar produto:', e);
              alert('Erro ao adicionar produto. Tente novamente.');
            }
          });
        });
      });
  },
  carrinho: renderCarrinho,
  contato: () => {
    app.innerHTML = `
      <h2>Contato</h2>
      <form>
        <div class="mb-3">
          <label for="nome" class="form-label">Nome</label>
          <input type="text" class="form-control" id="nome" />
        </div>
        <div class="mb-3">
          <label for="mensagem" class="form-label">Mensagem</label>
          <textarea class="form-control" id="mensagem" rows="3"></textarea>
        </div>
        <button type="submit" class="btn btn-success">Enviar</button>
      </form>
    `;
  }
};

function navigate(route) {
  window.location.hash = route;
  routes[route]?.();
}

document.querySelectorAll('[data-route]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const route = e.target.getAttribute('data-route');
    navigate(route);
  });
});

window.addEventListener('load', () => {
  const route = window.location.hash.replace('#', '') || 'home';
  navigate(route);
});
