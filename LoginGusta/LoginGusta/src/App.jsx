import './App.css'
import { useState } from 'react'

function IconeUsuario() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

function IconeOlho({ aberto }) {
  return aberto ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function MarcaLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3L3 21h18L12 3z" fill="#c8963e" />
      <path d="M12 9l-4.5 9h9L12 9z" fill="#fff" opacity="0.9" />
    </svg>
  )
}

function App() {
  const [login, setLogin]           = useState('')
  const [senha, setSenha]           = useState('')
  const [lembrar, setLembrar]       = useState(false)
  const [mostraSenha, setMostraSenha] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro]             = useState('')

  function aoEnviar(e) {
    e.preventDefault()
    setErro('')

    if (!login.trim() || !senha.trim()) {
      setErro('Preencha o login e a senha pra continuar.')
      return
    }

    setCarregando(true)
    setTimeout(() => {
      setCarregando(false)
      setErro('Login ou senha incorretos. Tenta de novo!')
    }, 1800)
  }

  return (
    <div className="pagina">

      <div className="ladoFoto">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop"
          alt="Equipe trabalhando junta"
        />
        <div className="escurecimento" />
        <div className="textoDaFoto">
          <p className="categoria">Activesoft Platform</p>
          <h2>Transforme sua equipe em <em>resultados reais.</em></h2>
        </div>
      </div>

      <div className="ladoForm">
        <div className="cantoSuperior" />
        <div className="cantoInferior" />

        <div className="caixaDoForm">

          <div className="logo">
            <div className="fundoLogo"><MarcaLogo /></div>
            <span className="nomeLogo">Active<span>soft</span></span>
          </div>

          <div className="tituloForm">
            <h1>Bem-vindo <em>de volta.</em></h1>
          </div>
          <div className="linhinha" />
          <p className="subtitulo">Acesse sua conta pra continuar</p>

          <form onSubmit={aoEnviar} noValidate>

            <div className="campo">
              <label htmlFor="campoLogin">Login</label>
              <div className="caixaInput">
                <input
                  id="campoLogin"
                  type="text"
                  placeholder="Digite seu login..."
                  autoComplete="username"
                  value={login}
                  onChange={e => setLogin(e.target.value)}
                />
                <span className="icone"><IconeUsuario /></span>
              </div>
            </div>

            <div className="campo">
              <label htmlFor="campoSenha">Senha</label>
              <div className="caixaInput">
                <input
                  id="campoSenha"
                  type={mostraSenha ? 'text' : 'password'}
                  placeholder="Digite sua senha..."
                  autoComplete="current-password"
                  value={senha}
                  onChange={e => setSenha(e.target.value)}
                />
                <button
                  type="button"
                  className="icone iconeBotao"
                  onClick={() => setMostraSenha(p => !p)}
                  aria-label={mostraSenha ? 'Esconder senha' : 'Ver senha'}
                >
                  <IconeOlho aberto={mostraSenha} />
                </button>
              </div>
            </div>

            {erro && <p className="msgErro">{erro}</p>}

            <div className="linhaOpcoes">
              <label className="lembrarMe">
                <input
                  type="checkbox"
                  checked={lembrar}
                  onChange={e => setLembrar(e.target.checked)}
                />
                Lembrar de mim
              </label>
              <a href="#" className="linkEsqueci">Esqueci meu login ou senha</a>
            </div>

            <button
              type="submit"
              className="botaoEntrar"
              disabled={carregando}
            >
              {carregando ? <span className="rodinha" /> : 'Entrar'}
            </button>

          </form>

          <p className="rodapeForm">
            Não tem conta ainda?&nbsp;<a href="#">Pede acesso aqui</a>
            <br /><br />
            © 2026 Activesoft. Todos os direitos reservados.
          </p>

        </div>
      </div>
    </div>
  )
}

export default App