import { supabase } from './supabase.js';

const email = document.getElementById('email');
const password = document.getElementById('password');
const button = document.getElementById('loginButton');
const message = document.getElementById('message');

button.addEventListener('click', async () => {
  message.textContent = 'Giriş yapılıyor...';

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.value.trim(),
    password: password.value
  });

  if (error) {
    message.textContent = 'Hata: ' + error.message;
    return;
  }

  const { data: roleData, error: roleError } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', data.user.id)
    .single();

  if (roleError || roleData.role !== 'admin') {
    message.textContent = message.textContent = roleError
  ? 'Yetki sorgusu hatası: ' + roleError.message
  : 'Bulunan rol: ' + (roleData?.role || 'Rol bulunamadı');
    await supabase.auth.signOut();
    return;
  }

  window.location.href = 'admin.html';
});
