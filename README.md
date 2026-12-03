# TelaLivre

Aplicativo web experimental para salas temporárias de compartilhamento de tela.

## Publicar com GitHub Pages

1. Abra **Settings** deste repositório.
2. Entre em **Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch **main** e a pasta **/(root)**; clique em **Save**.
5. Aguarde o GitHub publicar. O endereço será:
   https://thaynabrito02-gif.github.io/TelaLivre/

## Recursos
- Sala por código e convite por URL.
- Apelido opcional.
- Compartilhamento de tela e áudio do sistema, se o navegador oferecer a opção.
- Não solicita microfone.
- Gravação local da própria transmissão em WebM.
- Sem contas ou banco de dados de usuários.

## Limitações importantes
- O site é estático e fica hospedado no GitHub Pages. A sinalização inicial usa o serviço público PeerJS Cloud; portanto, a aplicação ainda depende desse serviço externo para descobrir/conectar participantes.
- O vídeo/áudio é transmitido por WebRTC ponto a ponto, não armazenado pelo GitHub Pages.
- O áudio do sistema depende do navegador e do sistema operacional. Chrome/Edge em desktop normalmente oferecem mais opções; celulares podem não oferecer captura de áudio do sistema.
- A captura de tela exige HTTPS e consentimento explícito do usuário.
- Peer-to-peer pode falhar em algumas redes restritivas sem TURN. O projeto não inclui um servidor TURN próprio.
- A gravação iniciada no app fica no dispositivo de quem grava. Isso não impede gravação externa por outros meios.
- Não há garantia de disponibilidade, privacidade ou capacidade de um serviço público de sinalização de terceiros.

## Privacidade
O app não implementa cadastro, perfil remoto, banco de dados, histórico de salas nem upload de gravações. O apelido não é salvo automaticamente. O provedor de hospedagem e o serviço de sinalização podem processar metadados técnicos de conexão, como endereço IP.
