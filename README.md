# ☕ Coffee Listing

Uma aplicação web **responsiva** que exibe dinamicamente uma lista de produtos de café.  
O app consome dados de uma **API em JSON** e renderiza automaticamente **cards interativos** com informações de cada item.

Construído com **HTML, TailwindCSS e TypeScript**, garantindo robustez, escalabilidade e fácil manutenção.

---

## 🚀 Funcionalidades

- **Conteúdo Dinâmico** → Busca dados de uma API pública e renderiza os cafés no layout.  
- **Design Responsivo** → Interface adaptada para desktop, tablet e mobile.  
- **UI Intuitiva** → Cards exibem nome, preço, avaliação e disponibilidade.  
- **Renderização Condicional** → Mostra corretamente as tags `Popular` e `Out of Stock`.  
- **Tratamento de Erros** → Redireciona para `notfound.html` em caso de falha na busca.  
- **Type Safety** → Implementado em TypeScript para reduzir erros de execução.  

---

## 🛠️ Tecnologias

- **HTML5** → Estrutura e semântica.  
- **CSS3** → Estilos personalizados.  
- **TailwindCSS** → Framework CSS utilitário para UI responsiva.  
- **TypeScript** → Superset tipado do JavaScript.  
- **JavaScript** → Código compilado a partir do TypeScript.  

---

HomePage

<img width="1871" height="924" alt="image" src="https://github.com/user-attachments/assets/bde3a8bb-20ba-4e4a-8749-3bfd83a4624d" />

---

NotFoundPage

<img width="1865" height="917" alt="image" src="https://github.com/user-attachments/assets/dc9f6196-b208-4eb5-af41-01f067663503" />

✨ Destaques do Código

Arquivo: ts/index.ts

Interface Coffee → garante consistência e segurança de tipos.

Função fetchAndRenderCoffeeData (async) → busca dados e trata erros (try...catch).

Função createCoffeeCard → gera dinamicamente o HTML dos cards.

Template literals + operadores ternários → usados para renderização condicional.

Propriedade onerror nas imagens → fallback em caso de link quebrado.
