# 🚗 Lamborghini Cars App

Este é um projeto em **React Native** que consome uma API de carros da **Lamborghini**, permitindo visualizar os modelos disponíveis com **nome, preço e imagem**.  
O app foi estruturado com base em boas práticas de organização de pastas e componentes reutilizáveis.

---

## 📂 Estrutura do Projeto

```
src/
 ┣ api/
 ┃ ┗ getCars.ts         # Funções para consumir a API de carros
 ┣ components/          # Componentes reutilizáveis
 ┃ ┣ BuyButton/         
 ┃ ┃ ┣ index.tsx        # Botão de compra
 ┃ ┃ ┗ style.tsx        
 ┃ ┣ CardView/
 ┃ ┃ ┣ actions.ts       # Ações relacionadas ao card
 ┃ ┃ ┣ index.tsx        # Card de visualização do carro
 ┃ ┃ ┣ props.tsx        # Tipagens de props
 ┃ ┃ ┗ style.tsx        
 ┃ ┗ Divider/
 ┃   ┣ index.tsx        # Divisor de conteúdo
 ┃   ┗ style.tsx        
 ┣ constants/
 ┃ ┗ car.ts             # Constantes do projeto
 ┣ screens/
 ┃ ┗ Garage/
 ┃   ┣ index.tsx        # Tela principal (Garage)
 ┃   ┗ style.tsx
```

---

## 🚀 Funcionalidades

- Listagem de carros da **Lamborghini** via API.  
- Exibição de **nome, preço e imagem** de cada carro.  
- Componente **CardView** para renderizar cada item.  
- Botão de compra (**BuyButton**) interativo.  
- Organização modular para facilitar manutenção e escalabilidade.  

---

## 🛠️ Tecnologias Utilizadas

- [React Native](https://reactnative.dev/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [Expo](https://expo.dev/) *(se aplicável)*  
- [Axios](https://axios-http.com/) *(para consumo de API, se usado)*  

---

## 📦 Instalação

1. Clone este repositório:

```bash
git clone https://github.com/WillianAmorim/lamborghini-garage.git
```

2. Acesse a pasta do projeto:

```bash
cd lamborghini-garage
```

3. Instale as dependências:

```bash
npm install
# ou
yarn install
```

4. Execute o app:

```bash
npx react-native run-android
# ou
npx react-native run-ios
```

Se estiver usando **Expo**:

```bash
npx expo start
```

---

## 📱 Componentes

- **Garage** → Componente principal que lista os carros.  
- **CardView** → Exibe informações detalhadas do carro.  
- **BuyButton** → Botão estilizado para ação de compra.  

---

## 🤝 Contribuição

Sinta-se à vontade para contribuir com melhorias, correções ou novas funcionalidades.  

1. Faça um fork do projeto  
2. Crie uma branch para sua feature (`git checkout -b feature/nome-da-feature`)  
3. Commit suas alterações (`git commit -m 'Adiciona nova feature'`)  
4. Faça push da branch (`git push origin feature/nome-da-feature`)  
5. Abra um **Pull Request**  

---

## 📄 Licença

Este projeto está sob a licença MIT.  
Sinta-se livre para usar e modificar como desejar.  

---

### ✨ Desenvolvido por [Willian Amorim](https://github.com/WillianAmorim)
