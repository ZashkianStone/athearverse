import { supabase } from './supabase.js';

const message = document.getElementById('message');
const addButton = document.getElementById('addContent');
const logoutButton = document.getElementById('logoutButton');

// Yönetici kontrolü
async function checkAdmin() {
  const { data: { user }, error } =
    await supabase.auth.getUser();

  if (error || !user) {
    window.location.href = 'login.html';
    return false;
  }

  const { data, error: roleError } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .single();

  if (roleError || data.role !== 'admin') {
    await supabase.auth.signOut();
    window.location.href = 'login.html';
    return false;
  }

  return true;
}

// İçerik ekleme
addButton.addEventListener('click', async () => {
  const allowed = await checkAdmin();
  if (!allowed) return;

  const title = document.getElementById('title').value.trim();
  const category = document.getElementById('category').value;
  const description =
    document.getElementById('description').value.trim();

  if (!title || !description) {
    message.textContent = 'Lütfen tüm alanları doldur.';
    return;
  }

  const { error } = await supabase
    .from('contents')
    .insert([{ title, category, description }]);

  if (error) {
    message.textContent = 'Hata: ' + error.message;
    return;
  }

  message.textContent = 'İçerik başarıyla eklendi!';

  document.getElementById('title').value = '';
  document.getElementById('description').value = '';
});

// Çıkış
logoutButton.addEventListener('click', async () => {
  await supabase.auth.signOut();
  window.location.href = 'login.html';
});

// Sayfa açılış kontrolü
checkAdmin();
// ATHEARVERSE MEDYA YÜKLEME

const uploadButton = document.getElementById('uploadMedia');
const mediaMessage = document.getElementById('mediaMessage');

uploadButton.addEventListener('click', async () => {
  mediaMessage.textContent = 'Yükleniyor...';

  const allowed = await checkAdmin();
  if (!allowed) return;

  const title = document.getElementById('mediaTitle').value.trim();
  const type = document.getElementById('mediaType').value;
  const description = document.getElementById('mediaDescription').value.trim();
  const file = document.getElementById('mediaFile').files[0];

  if (!title) {
    mediaMessage.textContent = 'Başlık yazmalısın.';
    return;
  }

  if (type !== 'story' && !file) {
    mediaMessage.textContent = 'Dosya seçmelisin.';
    return;
  }

  let mediaUrl = null;

  if (file) {
    const fileName = Date.now() + '-' + file.name.replace(/\s+/g, '-');

    const { error: uploadError } = await supabase.storage
      .from('athearverse-media')
      .upload(fileName, file);

    if (uploadError) {
      mediaMessage.textContent = 'Dosya hatası: ' + uploadError.message;
      return;
    }

    const { data } = supabase.storage
      .from('athearverse-media')
      .getPublicUrl(fileName);

    mediaUrl = data.publicUrl;
  }

  const categories = {
    story: 'Hikâyeler',
    image: 'Resimler',
    animation: 'Animasyonlar',
    video: 'Videolar'
  };

  const { error } = await supabase
    .from('contents')
    .insert([{
      title: title,
      category: categories[type],
      description: description,
      content_type: type,
      media_url: mediaUrl
    }]);

  if (error) {
    mediaMessage.textContent = 'Kayıt hatası: ' + error.message;
    return;
  }

  mediaMessage.textContent = 'İçerik başarıyla yüklendi!';

  document.getElementById('mediaTitle').value = '';
  document.getElementById('mediaDescription').value = '';
  document.getElementById('mediaFile').value = '';
});
