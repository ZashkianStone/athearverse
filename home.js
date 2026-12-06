import { supabase } from './supabase.js';

const contentList = document.getElementById('content-list');

async function loadContents() {
  contentList.textContent = 'İçerikler yükleniyor...';

  const { data, error } = await supabase
    .from('contents')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    contentList.textContent = 'Hata: ' + error.message;
    return;
  }

  contentList.innerHTML = '';

  if (!data || data.length === 0) {
    contentList.textContent = 'Henüz içerik eklenmemiş.';
    return;
  }

  data.forEach(item => {
    const article = document.createElement('article');

    const title = document.createElement('h3');
    title.textContent = item.title;

    const category = document.createElement('p');
    category.textContent = item.category;

    const description = document.createElement('p');
    description.textContent = item.description || '';

    article.append(title, category);

    if (item.content_type === 'image' ||
        item.content_type === 'animation') {
      if (item.media_url) {
        const img = document.createElement('img');
        img.src = item.media_url;
        img.alt = item.title;
        img.style.maxWidth = '100%';
        img.style.borderRadius = '12px';
        article.appendChild(img);
      }
    }

    if (item.content_type === 'video' && item.media_url) {
      const video = document.createElement('video');
      video.src = item.media_url;
      video.controls = true;
      video.style.maxWidth = '100%';
      article.appendChild(video);
    }

    if (item.content_type === 'story') {
      description.style.whiteSpace = 'pre-wrap';
    }

    article.appendChild(description);
    contentList.appendChild(article);
  });
}

  loadContents();
