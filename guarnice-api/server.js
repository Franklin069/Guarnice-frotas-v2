const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Conexão com o Banco de Dados
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Usuário padrão do MySQL
    password: '',      // Sua senha do MySQL (vazio no XAMPP)
    database: 'guarnice_frotas'
});

db.connect(err => {
    if (err) console.error('Erro ao conectar ao MySQL:', err);
    else console.log('Conectado ao Banco de Dados!');
});

// ROTA DE LOGIN (Para Admin e Usuários Comuns)
app.post('/login', (req, res) => {
    const { login, senha } = req.body;

    const query = "SELECT * FROM usuarios WHERE login = ? AND senha = ?";
    db.query(query, [login, senha], (err, results) => {
        if (err) return res.status(500).json({ message: "Erro no servidor" });

        if (results.length > 0) {
            // Se encontrou alguém, não importa se é admin ou usuário
            res.json({ 
                message: 'Sucesso', 
                user: results[0].nome, 
                tipo: results[0].tipo 
            });
        } else {
            res.status(401).json({ message: 'Login ou senha incorretos' });
        }
    });
});

// ROTA DE CADASTRO (Para novas pessoas poderem acessar)
app.post('/cadastro', (req, res) => {
    const { nome, login, senha } = req.body;

    const query = "INSERT INTO usuarios (nome, login, senha) VALUES (?, ?, ?)";
    db.query(query, [nome, login, senha], (err, result) => {
        if (err) return res.status(500).json({ message: "Erro ao cadastrar. Talvez login já exista." });
        res.json({ message: "Usuário cadastrado com sucesso!" });
    });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));