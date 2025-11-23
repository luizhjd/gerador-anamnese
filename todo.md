# Project TODO

## Funcionalidades Principais

- [x] Configurar paleta de cores inspirada no TribeMD Assist (branco, cinza, verde-água/ciano)
- [x] Configurar tipografia sans-serif moderna
- [x] Criar layout de página única com design limpo e profissional
- [x] Implementar dropdown de seleção de especialidade médica (42 modelos)
- [x] Criar campo de texto para entrada de transcrição de consulta
- [x] Implementar botão "Gerar Anamnese"
- [x] Criar área de exibição do resultado da anamnese gerada
- [x] Integrar API da OpenAI com modelo gpt-4o-mini
- [x] Implementar lógica de prompts dinâmicos por especialidade
- [x] Adicionar funcionalidade de copiar resultado
- [x] Adicionar funcionalidade de editar resultado
- [x] Implementar estados de loading durante geração
- [x] Adicionar tratamento de erros da API
- [x] Testar geração de anamnese para diferentes especialidades
- [x] Ajustes finais de UI/UX


## Novas Funcionalidades (Versão Beta)

- [x] Adicionar logo do TribeMD Assist no cabeçalho
- [x] Atualizar título para incluir "Beta (Ainda em teste)"
- [x] Implementar opção de personalizar prompt do sistema
- [x] Adicionar toggle para alternar entre prompt padrão e personalizado
- [x] Criar campo de texto para prompt personalizado
- [x] Testar geração com prompt personalizado


## Testes e Melhorias Finais

- [x] Testar seleção de especialidade
- [x] Testar entrada de transcrição
- [x] Testar geração com prompt padrão
- [x] Testar geração com prompt personalizado
- [x] Testar funcionalidade de copiar
- [x] Testar funcionalidade de baixar
- [x] Testar edição do resultado
- [x] Adicionar iframe do cursoia.med.br ao final da página


## Upload e Transcrição de Áudio

- [x] Adicionar botão de upload de áudio
- [x] Implementar suporte para formatos: .mp3, .wav, .m4a, .webm, .mp4
- [x] Integrar API Whisper da OpenAI para transcrição
- [x] Adicionar indicador de progresso durante transcrição
- [x] Preencher automaticamente campo de transcrição com resultado
- [x] Adicionar tratamento de erros para upload e transcrição
- [x] Testar upload e transcrição com arquivo de áudio real


## Atualização de Promoção e Redes Sociais

- [x] Remover iframe do cursoia.med.br
- [x] Criar banner/chamado para IA Prime - Ensinando IA para Médicos
- [x] Adicionar link para cursoia.med.br no banner
- [x] Adicionar feed do Instagram embedado (@cursoia.med.br)


## Diagnóstico e Correção de Publicação

- [ ] Verificar status do projeto e checkpoints
- [ ] Identificar causa do erro 404 no site publicado
- [ ] Orientar republicação com checkpoint correto


## Remoção de Funcionalidade de Upload de Áudio

- [x] Remover botão de upload de áudio
- [x] Remover input de arquivo
- [x] Remover função handleAudioUpload
- [x] Remover estados isTranscribing e audioFile
- [x] Remover imports não utilizados (Upload, Mic)
- [x] Simplificar placeholder do textarea
- [x] Remover testes de upload de áudio
