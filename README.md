# Site Campo Forte — publicação na Vercel

1. Envie esta pasta para um repositório no GitHub e importe o repositório na Vercel
   (ou, dentro da pasta, execute `npx vercel`). Framework: "Other". Sem comando de build.
2. Crie uma conta em resend.com, verifique o domínio da empresa e gere uma chave de API.
3. Na Vercel, em Settings > Environment Variables, cadastre:
   - RESEND_API_KEY  = a chave gerada
   - CONTATO_EMAIL   = e-mail que receberá as mensagens
   - EMAIL_REMETENTE = ex.: Site <site@seudominio.com.br> (domínio verificado)
4. Faça um novo deploy (Redeploy) e envie uma mensagem de teste.
5. No index.html, troque o e-mail e os demais dados fictícios.

Nunca escreva a chave de API dentro dos arquivos do site.
