import { useEffect, useState, type FormEvent } from 'react';
import { db } from '../../services/supabase';
export default function AccountPage() {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [user, setUser] = useState(''), [msg, setMsg] = useState('');
  useEffect(() => db?.auth.onAuthStateChange((_, s) => setUser(s?.user.email ?? '')).data.subscription.unsubscribe, []);
  useEffect(() => { db?.auth.getSession().then(({ data }) => setUser(data.session?.user.email ?? '')); }, []);
  if (!db) return <><h1>Account</h1><p>Sign-in works once Supabase is connected.</p></>;
  async function run(register: boolean) {
    const c = { email, password };
    const { error } = register ? await db!.auth.signUp({ ...c, options: { emailRedirectTo: location.origin + location.pathname } }) : await db!.auth.signInWithPassword(c);
    setMsg(error ? error.message : register ? 'Check your email to confirm.' : 'Signed in.');
  }
  if (user) return <><h1>Account</h1><p>{user}</p><button className="btn" onClick={() => db!.auth.signOut()}>Sign out</button></>;
  return <><h1>Sign in or register</h1><form className="card max-w-md" onSubmit={(e: FormEvent) => { e.preventDefault(); run(false); }}>
    <label>Email<input className="field" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
    <label>Password<input className="field" type="password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label>
    <button className="btn">Sign in</button> <button type="button" className="btn" onClick={e => e.currentTarget.form!.reportValidity() && run(true)}>Create account</button><p role="status">{msg}</p>
  </form></>;
}
