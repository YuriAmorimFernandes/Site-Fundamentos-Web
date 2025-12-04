// Espera o DOM inteiro carregar antes de rodar qualquer script
document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica Global (Menu Hamburger) ---
    // Isso vai rodar em TODAS as páginas
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const nav = document.querySelector('.navbar nav');

    if (hamburgerMenu && nav) {
        hamburgerMenu.addEventListener('click', () => {
            // Alterna a classe 'active' na navegação para mostrá-la/escondê-la
            nav.classList.toggle('active');
            
            // (Opcional) Muda o ícone de hamburger para um 'X'
            if (nav.classList.contains('active')) {
                hamburgerMenu.innerHTML = '&times;'; // Ícone 'X'
            } else {
                hamburgerMenu.innerHTML = '&#9776;'; // Ícone hamburger
            }
        });
    }

    // --- Lógica da Página Inicial (index.html) ---
    const searchFormIndex = document.getElementById('search-form-index');
    const searchInputIndex = document.getElementById('search-input-index');
    const noResultsIndex = document.getElementById('no-results-index');
    const recipeGridIndex = document.querySelector('.recipe-grid'); // Assumindo que o grid está no index

    // Só roda este bloco se encontrar os elementos do index
    if (searchFormIndex && searchInputIndex && noResultsIndex && recipeGridIndex) {
        
        // 1. Redireciona para a página de receitas com o termo de busca
        searchFormIndex.addEventListener('submit', (e) => {
            e.preventDefault();
            const searchTerm = searchInputIndex.value.trim();
            if (searchTerm) {
                window.location.href = `receitas.html?busca=${encodeURIComponent(searchTerm)}`;
            }
        });

        // 2. Filtro dinâmico na PRÓPRIA página inicial
        searchInputIndex.addEventListener('keyup', () => {
            const searchTerm = searchInputIndex.value.toLowerCase();
            const recipeCards = recipeGridIndex.querySelectorAll('.recipe-card');
            let found = false;

            recipeCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                const isVisible = title.includes(searchTerm) || description.includes(searchTerm);
                
                card.style.display = isVisible ? 'block' : 'none';
                if (isVisible) {
                    found = true;
                }
            });
            
            noResultsIndex.style.display = found ? 'none' : 'block';
        });
    }

    // --- Lógica da Página de Receitas (receitas.html) ---
    const searchInputReceitas = document.getElementById('search-input-receitas');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const recipeGridReceitas = document.getElementById('recipe-grid-receitas');

    // Só roda este bloco se encontrar os elementos da página de receitas
    if (searchInputReceitas && filterButtons.length > 0 && recipeGridReceitas) {
        
        const recipeCards = recipeGridReceitas.querySelectorAll('.recipe-card');
        const noResultsMessage = document.getElementById('no-results-receitas');
        
        let currentCategory = 'all';
        let currentSearchTerm = '';

        function filterRecipes() {
            let found = false;
            
            recipeCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                const category = card.getAttribute('data-category');

                const matchesCategory = (currentCategory === 'all' || category === currentCategory);
                const matchesSearch = (title.includes(currentSearchTerm) || description.includes(currentSearchTerm));
                
                if (matchesCategory && matchesSearch) {
                    card.style.display = 'block';
                    found = true;
                } else {
                    card.style.display = 'none';
                }
            });

            if (noResultsMessage) {
                noResultsMessage.style.display = found ? 'none' : 'block';
            }
        }

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                currentCategory = button.getAttribute('data-filter');
                filterRecipes();
            });
        });

        searchInputReceitas.addEventListener('keyup', () => {
            currentSearchTerm = searchInputReceitas.value.toLowerCase();
            filterRecipes();
        });

        const urlParams = new URLSearchParams(window.location.search);
        const searchTermFromHome = urlParams.get('busca');

        if (searchTermFromHome) {
            searchInputReceitas.value = searchTermFromHome;
            currentSearchTerm = searchTermFromHome.toLowerCase();
            filterRecipes();
        }
    }
});