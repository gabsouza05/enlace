const prisma = require("../data/prisma");

// ✅ CADASTRAR PRODUTO
const cadastrar = async (req, res) => {
  try {
    const { nome, preco, categoria, marca } = req.body;
    const arquivo = req.file;

    // validação básica
    if (!nome || !preco) {
      return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
    }

    let imgUrl = null;

    if (arquivo) {
      const caminhoFinal = `uploads/produtos/${arquivo.filename}`;
      imgUrl = `http://localhost:3000/${caminhoFinal}`;
    }

    const item = await prisma.produto.create({
      data: {
        nome,
        preco: Number(preco),
        categoria,
        marca,
        img: imgUrl
      }
    });

    res.status(201).json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: error.message });
  }
};

// ✅ LISTAR PRODUTOS
const listar = async (req, res) => {
  try {
    const lista = await prisma.produto.findMany();
    res.status(200).json(lista);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// ✅ BUSCAR PRODUTO POR ID
const buscar = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await prisma.produto.findUnique({
      where: { id: Number(id) }
    });

    if (!item) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// ✅ ATUALIZAR PRODUTO
const atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, preco, categoria, marca } = req.body;
    const arquivo = req.file;

    let dados = {
      nome,
      categoria,
      marca
    };

    if (preco) {
      dados.preco = Number(preco);
    }

    if (arquivo) {
      const caminhoFinal = `uploads/produtos/${arquivo.filename}`;
      dados.img = `http://localhost:3000/${caminhoFinal}`;
    }

    const item = await prisma.produto.update({
      where: { id: Number(id) },
      data: dados
    });

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// ✅ EXCLUIR PRODUTO
const excluir = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await prisma.produto.delete({
      where: { id: Number(id) }
    });

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

module.exports = {
  cadastrar,
  listar,
  buscar,
  atualizar,
  excluir
};