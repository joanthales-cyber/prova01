// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona todos os elementos necessários
    const menuLinks = document.querySelectorAll('.menu-link');
    const categorias = document.querySelectorAll('.categoria-section');
    const botoesComprar = document.querySelectorAll('.btn-comprar');
    
    // Função para mostrar categoria
    function mostrarCategoria(categoriaId) {
        // Esconde todas as categorias
        categorias.forEach(categoria => {
            categoria.classList.remove('active');
        });
        
        // Mostra a categoria selecionada
        const categoriaSelecionada = document.getElementById(categoriaId);
        if (categoriaSelecionada) {
            categoriaSelecionada.classList.add('active');
            
            // Scroll suave até a categoria
            setTimeout(() => {
                categoriaSelecionada.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 100);
        }
    }
    
    // Adiciona evento de clique nos links do menu
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove classe active de todos os links
            menuLinks.forEach(l => l.classList.remove('active'));
            
            // Adiciona classe active no link clicado
            this.classList.add('active');
            
            // Pega a categoria do atributo data
            const categoria = this.getAttribute('data-category');
            
            // Mostra a categoria correspondente
            if (categoria) {
                mostrarCategoria(categoria);
            }
        });
    });
    
    // Adiciona evento nos botões de comprar
    botoesComprar.forEach(botao => {
        botao.addEventListener('click', function() {
            // Encontra o produto card mais próximo
            const produtoCard = this.closest('.produto-card');
            
            if (produtoCard) {
                // Pega informações do produto
                const nomeProduto = produtoCard.querySelector('h3').textContent;
                const precoProduto = produtoCard.querySelector('.preco').textContent;
                
                // Feedback visual
                const textoOriginal = this.textContent;
                this.textContent = '✓ Adicionado!';
                this.style.backgroundColor = '#27ae60';
                this.disabled = true;
                
                // Mostra mensagem de confirmação
                setTimeout(() => {
                    alert('✅ Produto adicionado ao carrinho!\n\n' + 
                          'Produto: ' + nomeProduto + '\n' +
                          'Preço: ' + precoProduto + '\n\n' +
                          'Obrigado pela preferência!');
                    
                    // Restaura o botão
                    this.textContent = textoOriginal;
                    this.style.backgroundColor = '';
                    this.disabled = false;
                }, 500);
            }
        });
    });
    
    // Verifica se há uma âncora na URL
    if (window.location.hash) {
        const categoriaId = window.location.hash.substring(1);
        const linkCorrespondente = document.querySelector(`[data-category="${categoriaId}"]`);
        
        if (linkCorrespondente) {
            // Remove active de todos
            menuLinks.forEach(l => l.classList.remove('active'));
            // Ativa o link correspondente
            linkCorrespondente.classList.add('active');
            // Mostra a categoria
            mostrarCategoria(categoriaId);
        }
    }
    
    // Log de boas-vindas
    console.log('🏪 J.T PEÇAS - Sistema carregado com sucesso!');
    console.log('📞 Contato: (81) 99000-1111');
    console.log('👨‍💻 Desenvolvido por Joan Thales - (81) 98888-7777');
});