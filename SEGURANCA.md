# VALIS 8.2.1 — Segurança

## Neste pacote
1. Firestore rules fechadas
2. Storage rules fechadas
3. Sanitização de senhas em texto ao salvar
4. Rate limit de login
5. Headers HTTP (HSTS, nosniff, frame)
6. Aviso sem HTTPS
7. Documentação dos limites

## Depois de publicar o ZIP
1. Colar e publicar firestore.rules no Firebase
2. Colar e publicar storage.rules no Firebase
3. GitHub privado
4. Não compartilhar service account

## Próximo nível
Firebase Auth por usuário + Custom Claims + Cloud Functions para ações sensíveis


## Fase 2
Veja a pasta seguranca-fase2/ (regras por cargo + script de sincronização). Preparada, não ativada.

## Fase 3 e achados
Veja seguranca-fase3/PLANO.md. v0.2.30: senhas com PBKDF2 (migração automática no login) e "Auditoria de senhas" (Admin/Dev).

## v0.2.31 — HTML injetado (XSS armazenado)
Textos vindos da nuvem/disco (ocorrências, avisos, usuários, escalas etc.) têm < e > trocados por versões largas (＜ ＞) na entrada, e as telas da Supervisão escapam os textos. Resíduo: telas antigas que usam texto livre dentro de atributos (onclick/title) devem ser revisadas na reformulação da interface.

## v0.3.1 — Aparência
Botão 🎨 no topo: interface Nova/Clássica, tema escuro/claro e 5 cores de destaque (guardado no aparelho). Supervisão como central de comando. Tema claro revisado nas telas principais; telas raras (Labs/Admin) ainda podem ter pontos de baixo contraste.
