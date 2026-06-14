async function signIn(email, password) {
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  return { data, error };
}
async function signOut() {
  await db.auth.signOut();
  window.location.href = 'index.html';
}
async function checkSession() {
  const { data } = await db.auth.getSession();
  return data?.session || null;
}
async function getUser() {
  const { data } = await db.auth.getUser();
  return data?.user || null;
}
