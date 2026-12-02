Renan Camargo Franco 11261105398
Yan Augusto Benedito de Paiva 11261105401
Emerson Augusto Papa de Souza 11251100898

PROJETO – MINHA COLEÇÃO DE ÁLBUNS

1. Descrição do projeto

Sistema web desenvolvido para cadastrar, consultar e avaliar álbuns musicais, utilizando integração entre frontend, backend e banco de dados relacional.

2. Tecnologias utilizadas

Python
Django 6.1.3
JavaScript
Vite
Node.js
MariaDB 10.11.19
MySQL Workbench
XAMPP
phpMyAdmin

3. Funcionalidades

Cadastro de álbuns.
Listagem dos álbuns cadastrados.
Busca por título.
Contagem total de álbuns.
Cálculo da média das avaliações.
Identificação do álbum mais bem avaliado.
Armazenamento permanente no banco de dados.

4. Configuração do banco de dados

Iniciar o MySQL e o Apache pelo XAMPP.

Acessar o phpMyAdmin:

http://localhost/phpmyadmin/

Criar o banco de dados executando:

CREATE DATABASE minha_colecao

CHARACTER SET utf8mb4

COLLATE utf8mb4_unicode_ci;

Selecionar o banco minha_colecao, acessar a opção Importar e selecionar o arquivo minha_colecao.sql fornecido com o projeto.

Criar o usuário de conexão:

CREATE USER 'colecao_user'@'localhost'

IDENTIFIED BY 'Album12345';



GRANT ALL PRIVILEGES ON minha_colecao.*

TO 'colecao_user'@'localhost';



FLUSH PRIVILEGES;

Substituir Album12345 por uma senha própria. (caso Necessário) mas a senha é 'Album12345'

5. Configuração do backend

Abrir a pasta minha_colecao no Visual Studio Code.

No terminal PowerShell, executar:

python -m pip install -r requirements.txt

Configurar a variável de ambiente com a mesma senha definida no banco:

$env:DB_PASSWORD = "SuaSenhaLocal"

Executar:

python manage.py migrate

python manage.py runserver

Endereço do backend:

http://127.0.0.1:8000/

6. Configuração do frontend

Abrir um segundo terminal, mantendo o backend em execução.

Executar:

cd frontend

npm ci

npm run dev

Endereço do frontend:

http://localhost:5173/

7. Endpoints da API

Listagem de álbuns:

http://127.0.0.1:8000/api/albuns/

Resumo da coleção:

http://127.0.0.1:8000/api/albuns/resumo/

8. Banco de dados

Nome: minha_colecao

Tabela principal: albuns_album

Campos:

id
titulo
artista
ano
avaliacao

O arquivo SQL contém a estrutura exportada do banco e os nove álbuns cadastrados para demonstração.

9. Considerações finais

O projeto demonstra a integração entre a interface web, a API desenvolvida em Django e o banco de dados MariaDB.

As dependências do frontend não acompanham a entrega, devendo ser instaladas pelo comando npm ci.

Para o funcionamento completo, o banco de dados, o backend e o frontend devem estar em execução.
