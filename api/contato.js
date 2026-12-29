// Envia o formulário de contato por e-mail usando a API do Resend.
const resposta = (status, dados) => Response.json(dados, { status });

export default {
  async fetch(request) {
    if (request.method !== "POST") return resposta(405, { erro: "Método não permitido" });

    let d;
    try { d = await request.json(); } catch { return resposta(400, { erro: "Dados inválidos" }); }

    const texto = (v, max) => String(v ?? "").trim().slice(0, max);
    if (texto(d?.site, 100)) return resposta(200, { ok: true }); // armadilha para robôs

    const nome = texto(d?.nome, 100), telefone = texto(d?.telefone, 40);
    const criacao = texto(d?.criacao, 40), mensagem = texto(d?.mensagem, 3000);
    if (!nome || !telefone) return resposta(400, { erro: "Informe nome e telefone" });

    const { RESEND_API_KEY, CONTATO_EMAIL, EMAIL_REMETENTE } = process.env;
    if (!RESEND_API_KEY || !CONTATO_EMAIL || !EMAIL_REMETENTE) {
      console.error("Variáveis de ambiente ausentes");
      return resposta(500, { erro: "Envio não configurado" });
    }

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: EMAIL_REMETENTE,
        to: [CONTATO_EMAIL],
        subject: `Contato pelo site: ${criacao}`,
        text: `Nome: ${nome}\nTelefone: ${telefone}\nCriação: ${criacao}\n\n${mensagem}`,
      }),
    });
    if (!r.ok) {
      console.error("Resend", r.status, await r.text());
      return resposta(502, { erro: "Falha no envio" });
    }
    return resposta(200, { ok: true });
  },
};
