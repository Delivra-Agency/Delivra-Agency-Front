import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import logoUrl from './assets/delivra-logo.png'; // Verifique o caminho da sua imagem

interface IProduto {
  id: number;
  nome: string;
  preco: number;
  imagemUrl: string;
  saudavel: boolean;
  disponivel: boolean;
  categoria?: { id: number };
  usuario?: { id: number };
}

const api = axios.create({ baseURL: 'http://localhost:3000' });

const IMG_PRODUTO_PADRAO = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400';
const IMG_USER_PADRAO = 'https://ui-avatars.com/api/?name=Jean+Pedro&background=FFFFFF&color=374151';

function App() {
  const [produtos, setProdutos] = useState<IProduto[]>([]);
  const [usuario, setUsuario] = useState<any>(null);
  const [view, setView] = useState<'home' | 'cart'>('home');

  useEffect(() => {
    fetchData();
    fetchUser();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/produtos/all');
      setProdutos(res.data);
    } catch (e) { console.error("Erro ao carregar produtos"); }
  };

  const fetchUser = async () => {
    try {
      const res = await api.get('/usuarios/1');
      setUsuario(res.data);
    } catch (e) { console.error("Usuário 1 não encontrado."); }
  };

  // FILTRO DE SAUDÁVEIS
  const handleSaudaveis = async () => {
    try {
      const res = await api.get('/produtos/saudaveis');
      if (res.data.length === 0) {
        alert("Nenhum item saudável encontrado no banco.");
      }
      setProdutos(res.data);
      setView('home');
    } catch (e) { alert("Erro ao buscar saudáveis."); }
  };

  const handleCadastrarUsuario = async () => {
    const nome = prompt("Nome completo:");
    if (!nome) return;
    const user = prompt("Usuário:");
    const email = prompt("E-mail:");
    const senha = prompt("Senha:");

    const novo = { 
      nome, 
      usuario: user, 
      email, 
      senha, 
      foto: `https://ui-avatars.com/api/?name=${nome.replace(" ", "+")}` 
    };

    try {
      await api.post('/usuarios/cadastrar', novo);
      alert("Usuário cadastrado!");
      fetchUser();
    } catch (e) { alert("Erro no cadastro."); }
  };

  const toggleCart = async (p: IProduto, status: boolean) => {
    try {
      const payload = { 
        id: p.id,
        nome: p.nome,
        preco: Number(p.preco),
        imagemUrl: p.imagemUrl || IMG_PRODUTO_PADRAO,
        saudavel: Boolean(p.saudavel),
        disponivel: status, 
        categoria: { id: p.categoria?.id || 1 }, 
        usuario: { id: p.usuario?.id || 1 }    
      };

      await api.put('/produtos/atualizar', payload);
      
      setProdutos(prev => prev.map(item => 
        item.id === p.id ? { ...item, disponivel: status } : item
      ));

      if (status === true) setView('home'); 
      
    } catch (e) { alert("Erro no carrinho."); }
  };

  const filtrados = produtos.filter(p => 
    view === 'home' ? p.disponivel !== false : p.disponivel === false
  );

  return (
    <div className="container">
      {/* NOVA NAV BAR COM LÓGICA DE ALINHAMENTO */}
      <nav className="navbar">
        <div className="navbar-logo">
          {/* Certifique-se de salvar a logo como assets/delivra-logo.png */}
          <img src={logoUrl} alt="Delivra Agency Logo" className="logo" />
        </div>
        
        <div className="menu-actions">
          <button onClick={() => { setView('home'); fetchData(); }}>Home</button>
          <button onClick={() => setProdutos([...produtos].reverse())}>Special Price</button>
          <button onClick={() => setView('cart')} className={view === 'cart' ? 'active' : ''}>
            🛒 Carrinho ({produtos.filter(p => p.disponivel === false).length})
          </button>
          <button onClick={handleSaudaveis} className="btn-saudaveis">Saudáveis 🥗</button>
        </div>
        
        <div className="user-profile" onClick={handleCadastrarUsuario} style={{ cursor: 'pointer' }}>
          <img 
            src={usuario?.foto || IMG_USER_PADRAO} 
            className="profile-pic" 
            onError={(e) => e.currentTarget.src = IMG_USER_PADRAO} 
          />
          <div className="user-text">
            <h1>{usuario?.nome || "Jean Pedro"}</h1>
            <p>Dev Training @{usuario?.usuario || "jean.dev"}</p>
          </div>
        </div>
      </nav>

      <main className="grid">
        {filtrados.map((p) => (
          <div key={p.id} className={`card ${p.saudavel ? 'saudavel-card' : ''}`}>
            <img src={p.imagemUrl} onError={(e) => e.currentTarget.src = IMG_PRODUTO_PADRAO} />
            <div className="card-body">
              {/* O emoji 🥗 só aparece se saudavel for true */}
              <h3>{p.nome} {p.saudavel ? "🥗" : ""}</h3>
              <span className="price">R$ {Number(p.preco).toFixed(2)}</span>
              <div className="actions">
                {view === 'home' ? (
                  <button onClick={() => toggleCart(p, false)} className="btn-cart">Adicionar 🛒</button>
                ) : (
                  <button onClick={() => toggleCart(p, true)} className="btn-remove">Remover</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;