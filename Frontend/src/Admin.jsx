function Admin({ setPage }) {
  const handleLogin = (e) => {
    e.preventDefault();

   
    setPage("admindashboard");
  };

  return (
    <div className="login-container">
      <h2>Connexion Admin</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Mot de passe" required />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default Admin;
