# Roadmap do Onde Dói DR

## Versão 1 — pronta (16/12/2026)

O profissional atende, monta o plano e acompanha. Nada é automático além dos alertas no painel.

- Plano assinado pelo profissional (nome e registro), entregue por link ou QR code.
- Paciente aceita o acompanhamento, vê os movimentos animados, registra dor e sinais de alerta todo dia.
- Dor no limite ou sinal de alerta: o app do paciente manda parar naquele dia e enviar o relatório.
- Relatório enviado pelo paciente pelo WhatsApp; o painel lê e atualiza.
- Painel com números no topo, lista "Precisa de você", evolução da dor e dia a dia de cada paciente.
- Sem servidor, sem cadastro, grátis.

## Versão 2 — depois da consulta, o sistema ajuda sozinho (a fazer)

Pedido do Nei (16/12/2026): "versao2 pode ser automatico depois do paciente ter feito uma consulta ele tem o
sitema automatizado para ajudar. e claro o medico vai ter monitoramentos e alertas".

O limite que não muda: **o sistema nunca prescreve sem aprovação**. Ele ajusta dentro de regras que o profissional
assinou e avisa.

| Passo | O que faz | Precisa de |
|---|---|---|
| 2.0 Movimento do profissional | Campo para o profissional descrever um movimento próprio (só texto, sem desenho), além dos 16 do catálogo. | Nada novo; aviso claro de que a fonte é o próprio profissional |
| 2.1 Progressão por regra | O profissional define no plano: "se a dor ficar ≤ 3 por N dias com ≥ 80% feito, sobe um nível; se passar de 5, volta um". O app do paciente aplica e registra a mudança no relatório. | Níveis de dose por movimento no catálogo, com fonte |
| 2.2 Lembrete no celular | Notificação diária sem baixar arquivo de calendário. | App instalável (PWA) com service worker |
| 2.3 Relatório automático | O diário vai sozinho ao profissional, sem o paciente tocar em enviar. | Servidor (e com ele LGPD: consentimento, hospedagem, acesso) |
| 2.4 Alerta em tempo real | Sinal de alerta avisa o profissional na hora (WhatsApp, e-mail ou notificação). | Servidor, 2.3 |
| 2.5 Painel em vários aparelhos | O mesmo painel no computador e no celular do profissional, e para a equipe da clínica. | Servidor e login |
| 2.6 Sugestão de plano | A partir da queixa registrada na consulta, o sistema sugere movimentos; o profissional aprova ou edita. | Revisão clínica dos movimentos |

Antes da 2.3: confirmar as regras dos conselhos (CFM, COFFITO) para monitorar a distância e se o ajuste automático
faz o sistema contar como software de saúde para a Anvisa. Antes de qualquer divulgação para clínicas: revisão dos
16 movimentos por um fisioterapeuta.
