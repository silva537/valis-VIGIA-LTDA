# VALIS VIGIA — revisão técnica do pacote 0.3.2

## O que foi corrigido nesta cópia
1. Exclusão de mensagens e postos: a comparação de IDs agora aceita IDs numéricos e textuais (evita falha quando o botão envia um tipo diferente do armazenado).
2. A exclusão agora verifica se o item realmente existia e informa quando a gravação no Firebase falha, em vez de sempre mostrar sucesso.
3. Menu DEV: os botões antes chamados “Aviso global” e “Limpar aviso” estavam ligados às funções 14 e 15, que na realidade apagavam atividades e configuravam a expiração do feed. Os rótulos foram corrigidos para descrever as ações reais.
4. Versão atualizada para 0.3.2 em index.html e version.json.

## Inventário: manter
- `index.html`: aplicativo principal; indispensável.
- `manifest.json`: instalação PWA; manter.
- `pwabuilder-sw.js` e `sw.js`: service workers; manter até validar o fluxo de cache/notificações.
- `launchericon-*.png`: ícones PWA; manter.
- `vercel.json`: cabeçalhos e cache da hospedagem; manter.
- `version.json`: controle de atualização; manter.
- `firestore.rules`, `storage.rules`: regras atualmente fornecidas no pacote; manter como referência, mas NÃO publicar sem revisar o estado real do Firebase.
- `firestore.rules.fase2`: proposta de regras com Custom Claims; não está ativada automaticamente.
- `sincronizar-papeis.js` e `papeis-confiaveis.example.json`: ferramentas auxiliares para preparar cargos confiáveis; exigem credencial de serviço guardada fora do ZIP/GitHub.
- `functions-fcm-sample.js`: exemplo de envio FCM no servidor; não é implantado automaticamente.
- `manutencao.json`: configuração de manutenção inicial; manter se o app a utiliza.
- `LEIA-ME-FCM.txt`, `LEMBRETE-PONTO.md`, `NATIVO-ANDROID.txt`, `PACK-10-LEIA-ME.txt`, `REGRAS_FIRESTORE.txt`, `REVISAO-PERMISSOES.txt`, `SEGURANCA.md`, `seguranca-fase3/PLANO.md`: documentação. Não são carregados como código pelo navegador.

## Itens removidos desta cópia limpa
- Arquivos com prefixo `.trashed-`: cópias marcadas como descartadas.
- Cópias duplicadas dentro de `seguranca-fase2/`: os mesmos arquivos já existem na raiz (`firestore.rules.fase2`, `papeis-confiaveis.example.json`, `sincronizar-papeis.js`).
- O `seguranca-fase2/LEIA-ME.md` duplicava o conteúdo da documentação de fase 2. O plano de segurança fase 3 foi preservado.

## Achados importantes que ainda exigem trabalho/decisão
1. **Grok ainda não está integrado neste arquivo.** A varredura do `index.html` não encontrou código/área de Assistente IA nem chamadas para `api.x.ai`. Não foi adicionada a chave que você compartilhou: ela deve ser revogada/rotacionada, pois foi exposta na conversa.
2. **A Vercel ainda não tem backend Grok neste ZIP.** Para integração segura, será necessário criar uma função `/api/grok`, guardar `XAI_API_KEY` nas Environment Variables da Vercel e validar a identidade/cargo no servidor.
3. **A validação por cargo no navegador não é segurança de servidor.** O app usa Firebase Auth anônimo em parte do fluxo. As regras `firestore.rules` permitem que qualquer usuário autenticado leia e atualize documentos permitidos em `valis/*`; isso não protege de verdade ações por cargo. A fase 2 usa Custom Claims, mas depende de provisionar claims e testar antes de publicar.
4. **Há contas padrão recriadas no código.** A análise da rotina de inicialização encontrou lógica que recria `admin`/`dev` com senhas conhecidas (`admin123` / `dev12345`) se não existirem. Isso é um risco crítico; remover exige migração e plano de recuperação de acesso, não foi alterado automaticamente.
5. **O documento `db_v42` reúne dados de muitos usuários.** O plano `seguranca-fase3/PLANO.md` descreve hashes de senha e dados operacionais no mesmo documento. É necessária migração controlada para credenciais no servidor e regras mais restritas.
6. **Aviso global e mensagens não são a mesma coisa.** O envio de mensagens grava em `db.msg` e também espelha um único documento `valis/aviso`. O histórico de mensagens pode ser excluído pelo botão da lista; o aviso global do documento é outra estrutura. Não foi implementada exclusão do documento global para evitar apagar conteúdo de todos sem confirmação do fluxo desejado.
7. **FCM não está completo só por existir o arquivo de exemplo.** `functions-fcm-sample.js` precisa ser configurado e implantado no Firebase Functions; tokens e regras também precisam ser validados.
8. **Documentação com versões antigas/inconsistentes.** Alguns textos mencionam 8.2.0, 8.4.0 e 9.1.0, enquanto o código do app enviado declarava 0.3.1. O código/`version.json` desta cópia agora declaram 0.3.2; os textos históricos foram mantidos para não apagar contexto.

## Verificação realizada
- Os 9 blocos JavaScript inline do HTML original passaram em `node --check`.
- A alteração da função de exclusão e os rótulos foram conferidos estaticamente.
- Não foi possível testar login real, Firebase, Vercel, entrega de push ou chamadas reais da xAI neste ambiente.
- Portanto, esta é uma revisão estática e uma correção de código; não é uma certificação de segurança nem confirmação de funcionamento em produção.

## Como enviar para o GitHub pelo celular
1. Baixe este ZIP e extraia-o no aparelho.
2. No GitHub, abra o repositório → `Add file` → `Upload files`.
3. Se o seletor do Android não deixar escolher a pasta inteira, use um gerenciador de arquivos para selecionar todos os arquivos extraídos e compartilhar/enviar em lote. Outra opção é abrir o GitHub no Chrome em “Versão para computador”.
4. Não envie arquivos de credenciais privadas. Nunca coloque `service-account.json`, chaves privadas ou `.env` no repositório.
5. A Vercel normalmente faz deploy automático quando você envia os arquivos para a branch conectada ao projeto. Faça backup antes e confira o deployment.

## Atenção
Não publique `firestore.rules.fase2` por cima das regras atuais sem antes configurar Custom Claims e testar Admin/DEV/Supervisor/Vigilante no Firebase Rules Simulator. Uma publicação prematura pode bloquear funções do app.
