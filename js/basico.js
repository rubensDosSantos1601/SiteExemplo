const P = [["bov", "Bovinos Leite 22", "Para vacas em lactação. Peletizada, saco de 40 kg ou granel."], ["bov", "Corte Engorda", "Concentrado energético para terminação em confinamento."], ["sui", "Suínos Inicial", "Alta digestibilidade para leitões após o desmame."], ["sui", "Suínos Terminação", "Foco em conversão alimentar e qualidade de carcaça."], ["ave", "Postura", "Cálcio e fósforo equilibrados para cascas resistentes."], ["ave", "Frango de Corte", "Programa inicial, crescimento e final."], ["pei", "Aqua Crescimento", "Ração extrusada flutuante para tilápias."]];
const C = { bov: "#8a5a2b", sui: "#d9776a", ave: "#f4b81c", pei: "#2f7f9e" };
// FICHA DE CADA PRODUTO: escreva entre as aspas, pelo nome do produto.
const CAMPOS = ["Fase ou categoria indicada", "Benefícios", "Composição básica", "Níveis de garantia", "Modo de usar e quantidade", "Restrições de uso", "Forma física", "Embalagens", "Armazenamento e validade", "Registro no MAPA"];
const FICHAS = {
    "Bovinos Leite 22": { "Fase ou categoria indicada": "Vacas em lactação", "Forma física": "Peletizada", "Embalagens": "Saco de 40 kg ou granel", "Níveis de garantia": "Exemplo: proteína bruta mín. 220 g/kg" },
    "Aqua Crescimento": { "Fase ou categoria indicada": "Tilápias em crescimento", "Forma física": "Extrusada flutuante" }
};
const ficha = n => `<details><summary>Ver ficha técnica</summary><dl>${CAMPOS.map(c => `<dt>${c}</dt><dd>${(FICHAS[n] || {})[c] || "A preencher"}</dd>`).join("")}</dl></details>`;
lista.innerHTML = P.map(p => `<article class="prod" data-s="${p[0]}" style="--c:${C[p[0]]}"><h3>${p[1]}</h3><p class="muted">${p[2]}</p>${ficha(p[1])}<a class="link" href="#contato">Pedir orçamento</a></article>`).join("");
const bs = document.querySelectorAll(".filters button");
bs.forEach(b => b.onclick = () => { bs.forEach(x => x.setAttribute("aria-pressed", x === b)); document.querySelectorAll(".prod").forEach(c => c.hidden = !!b.dataset.f && c.dataset.s !== b.dataset.f) });
function show() {
    let h = location.hash.slice(1); if (!document.getElementById("v-" + h)) h = "inicio";
    document.querySelectorAll("main>div").forEach(d => d.classList.toggle("on", d.id === "v-" + h));
    document.querySelectorAll("nav a").forEach(a => a.hash === "#" + h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); scrollTo(0, 0)
}
// DOCUMENTOS: coloque entre as aspas o endereço do PDF, ex.: "documentos/politica.pdf".
const DOCS = [["Política de qualidade", ""], ["Certificados", ""], ["Registros no MAPA", ""], ["Manual de Boas Práticas de Fabricação (resumo)", ""], ["Catálogo técnico de produtos", ""]];
docs.innerHTML = DOCS.map(([n, u]) => `<li><span>${n}</span>${u ? `<a class="btn" href="${u}" download>Baixar PDF</a>` : '<span class="muted">Arquivo em breve</span>'}</li>`).join("");
addEventListener("hashchange", show); show();
const atual = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
document.querySelectorAll(".ctrl button").forEach(b => b.onclick = () => track.scrollTo({ left: (atual() + Number(b.dataset.d) + 4) % 4 * track.clientWidth, behavior: "smooth" }));
track.onscroll = () => cont.textContent = (atual() + 1) + " de 4";
// ENVIO DE E-MAIL: troque o endereço abaixo.
const EMAIL = "contato@suaempresa.com.br";
// Envio direto pela função em api/contato.js.
const ENDPOINT = "/api/contato";
f.onsubmit = async e => {
    e.preventDefault();
    const [nome, tel, criacao, msg] = [...f.elements].map(x => x.value);
    if (ENDPOINT) {
        const b = f.querySelector("button"); b.disabled = true; ok.textContent = "Enviando…";
        try { const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ nome, telefone: tel, criacao, mensagem: msg, site: f.elements.site.value }) }); if (!r.ok) throw 0; f.reset(); ok.textContent = "Mensagem enviada. Em breve entraremos em contato." }
        catch { ok.textContent = "Não foi possível enviar. Tente novamente ou escreva para " + EMAIL + "." }
        b.disabled = false; return
    }
    const url = `mailto:${EMAIL}?subject=${encodeURIComponent("Contato pelo site: " + criacao)}&body=${encodeURIComponent(`Nome: ${nome}\nTelefone: ${tel}\nCriação: ${criacao}\n\n${msg}`)}`;
    ok.innerHTML = `Falta um passo: envie a mensagem pelo seu aplicativo de e-mail. Se ele não abriu, <a class="link" href="${url}" target="_blank">toque aqui</a> ou escreva para ${EMAIL}.`;
    location.href = url
};