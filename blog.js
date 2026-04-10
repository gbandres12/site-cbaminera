import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

async function fetchPosts() {
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/posts?select=*&order=created_at.desc`, {
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`
            }
        });
        
        if (!response.ok) throw new Error('Falha ao carregar postagens');
        
        const posts = await response.json();
        renderPosts(posts);
    } catch (error) {
        console.error('Erro no Blog:', error);
        document.getElementById('blogContainer').innerHTML = '<p>Erro ao carregar postagens. Tente novamente mais tarde.</p>';
    }
}

function renderPosts(posts) {
    const container = document.getElementById('blogContainer');
    if (!posts || posts.length === 0) {
        container.innerHTML = '<p>Nenhuma postagem encontrada.</p>';
        return;
    }

    container.innerHTML = posts.map(post => `
        <article class="blog-card reveal-up">
            <div class="blog-image">
                <img src="${post.image_url || 'images/hero.png'}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <span class="blog-date">${new Date(post.created_at).toLocaleDateString('pt-BR')}</span>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="#" class="btn-text">Ler mais <i class="fas fa-arrow-right"></i></a>
            </div>
        </article>
    `).join('');
}

// Initialize if container exists
if (document.getElementById('blogContainer')) {
    fetchPosts();
}
