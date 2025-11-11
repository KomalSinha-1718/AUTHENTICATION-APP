const $ = id => document.getElementById(id);
function setText(id, txt){ $(id).innerText = typeof txt === 'string' ? txt : JSON.stringify(txt, null, 2); }

async function api(path, method='GET', body, token){
  const opts = { method, headers: {} };
  if (body) { opts.headers['Content-Type']='application/json'; opts.body = JSON.stringify(body); }
  if (token) opts.headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(path, opts);
  const data = await res.json().catch(()=>({}));
  return { ok: res.ok, status: res.status, data };
}

document.getElementById('btn-register').addEventListener('click', async ()=>{
  setText('reg-result', 'Registering...');
  const name = $('reg-name').value, email = $('reg-email').value, password = $('reg-password').value;
  const r = await api('/api/register','POST',{name,email,password});
  if (r.ok) {
    localStorage.setItem('token', r.data.token);
    setText('reg-result', 'Registered. Token saved to localStorage.');
  } else {
    setText('reg-result', r.data.error || ('Error: ' + r.status));
  }
});

document.getElementById('btn-login').addEventListener('click', async ()=>{
  setText('login-result', 'Logging in...');
  const email = $('login-email').value, password = $('login-password').value;
  const r = await api('/api/login','POST',{email,password});
  if (r.ok) {
    localStorage.setItem('token', r.data.token);
    setText('login-result', 'Logged in. Token saved to localStorage.');
  } else {
    setText('login-result', r.data.error || ('Error: ' + r.status));
  }
});

document.getElementById('btn-profile').addEventListener('click', async ()=>{
  setText('profile-result', 'Loading profile...');
  const token = localStorage.getItem('token');
  const r = await api('/api/profile','GET',null,token);
  if (r.ok) setText('profile-result', JSON.stringify(r.data.user, null, 2));
  else setText('profile-result', r.data.error || ('Error: ' + r.status));
});
