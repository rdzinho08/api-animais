import express from "express";
import animalRoutes from "../routes/animalRoutes.js";
import animalService from "../services/animalService.js";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const frontendPath = join(__dirname, "../../..", "frontend");


app.use(cors());
app.use(express.json());
app.use(express.static(frontendPath));


app.get("/test", (req, res) => {
  res.json({ message: "Servidor está funcionando!", timestamp: new Date() });
});


app.get("/animais", async (req, res) => {
  try {
    const animais = await animalService.getAllAnimais();
    res.json(animais);
  } catch (error) {
    console.error("Erro ao buscar animais:", error);
    res.status(404).json({ error: error.message });
  }
});

app.use(animalRoutes);


app.get("/", (req, res) => {
  res.sendFile(join(frontendPath, "index.html"));
});


app.use((req, res) => {
  console.log(`404 - ${req.method} ${req.path}`);
  res.status(404).json({ error: "Rota não encontrada", path: req.path });
});

app.listen(PORT, () => {
  console.log(`Servidor do ZOO rodando na porta: ${PORT}`);
  console.log(`Acesse http://localhost:${PORT} para ver a aplicação`);
});

