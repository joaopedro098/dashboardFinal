
// Configurações do Express e Body-Parser
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sequelize = require('./config/database');
const Entrega = require('./model/Entrega');

// 💡 A CRIAÇÃO DO APP PRECISA VIR AQUI, ANTES DE TUDO:
const app = express();

// Só agora você pode usar o "app." à vontade:
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ... resto das suas rotas (GET, POST) e o listen lá embaixo
// Engine de Visualização (EJS) para renderizar o HTML
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- ROTAS DE VISUALIZAÇÃO (GET) ---

// ROTA 1: Listar entregas Pendentes (Página Principal com a tabela limpa)
app.get('/', async (req, res) => {
  try {
    const entregasPendentes = await Entrega.findAll({ where: { status: 'Pendente' } });
    res.render('index', { entregas: entregasPendentes });
  } catch (error) {
    res.status(500).send("Erro ao buscar entregas: " + error.message);
  }
});

// ROTA 2: Listar entregas Concluídas (Página de Histórico Separada)
app.get('/concluidas', async (req, res) => {
  try {
    const entregasConcluidas = await Entrega.findAll({ where: { status: 'Concluída' } });
    
    // Mapeia adicionando a lógica de verificação de atraso solicitada
    const dadosProcessados = entregasConcluidas.map(item => {
      const entrega = item.toJSON();
      entrega.atrasado = entrega.dias_reais > entrega.prazo_days ? 'Sim' : 'Não';
      return entrega;
    });

    res.render('concluidas', { entregas: dadosProcessados });
  } catch (error) {
    res.status(500).send("Erro ao buscar concluídas: " + error.message);
  }
});

// ROTA 3: Abrir a nova página exclusiva de Cadastro de Entrega
app.get('/cadastro', (req, res) => {
  res.render('cadastro');
});


// --- ROTAS DE AÇÃO OPERACIONAL (POST) ---

// ROTA 4: Processar o formulário e adicionar nova entrega (vindo da aba /cadastro)
app.post('/entregas/add', async (req, res) => {
  try {
    const { transportadora, regiao, prazo_days } = req.body;
    await Entrega.create({
      transportadora,
      regiao,
      prazo_days: parseInt(prazo_days),
      status: 'Pendente'
    });
    // Após salvar, redireciona de volta para o painel de pendentes
    res.redirect('/');
  } catch (error) {
    res.status(500).send("Erro ao adicionar entrega: " + error.message);
  }
});

// ROTA 5: Marcar entrega como Concluída (informando os dias reais)
app.post('/entregas/concluir/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { dias_reais } = req.body;
    
    await Entrega.update(
      { 
        status: 'Concluída',
        dias_reais: parseInt(dias_reais) || 0
      },
      { where: { id_entrega: id } }
    );
    res.redirect('/');
  } catch (error) {
    res.status(500).send("Erro ao atualizar status: " + error.message);
  }
});

// ROTA 6: Excluir item do banco de dados
app.post('/entregas/deletar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Entrega.destroy({ where: { id_entrega: id } });
    res.redirect('/');
  } catch (error) {
    res.status(500).send("Erro ao excluir entrega: " + error.message);
  }
});


// --- INICIALIZAÇÃO DO SERVIDOR ---
const PORT = 3000;
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso em http://localhost:${PORT}`);
  });
}).catch(err => console.log("Erro ao sincronizar banco:", err));