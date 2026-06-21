# 🤖 Spring AI Demo

A full-stack AI-powered web application built with **Spring Boot** and **Google Gemini API**. Features an interactive AI chatbot, a smart recipe generator, and a personalized movie recommender — all wrapped in a sleek, modern dark-themed UI.

![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.1-6DB33F?style=flat-square&logo=springboot)
![Spring AI](https://img.shields.io/badge/Spring%20AI-2.0-6DB33F?style=flat-square)
![Gemini](https://img.shields.io/badge/Google%20Gemini-API-4285F4?style=flat-square&logo=google)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## ✨ Features

### 💬 AI Chat
- Real-time conversational AI powered by Google Gemini
- Chat-style UI with message bubbles and typing indicators
- Smooth animations and auto-scroll

### 🍳 Recipe Generator
- Generate detailed recipes from ingredients you have on hand
- Filter by cuisine type (Indian, Italian, etc.)
- Specify dietary restrictions (vegan, gluten-free, etc.)

### 🎬 Movie Recommender
- Get 10 personalized movie & web-series recommendations
- Filter by genre (thriller, comedy, sci-fi, etc.)
- Add movies you've liked for smarter suggestions

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Java 17, Spring Boot 4.1, Spring AI 2.0 |
| **AI Model** | Google Gemini (via Spring AI) |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Build Tool** | Maven |

---

## 📁 Project Structure

```
SpringAiDemo/
├── src/main/java/com/ai/SpringAiDemo/
│   ├── SpringAiDemoApplication.java    # Main application entry point
│   ├── GenAiController.java            # REST controller with all endpoints
│   ├── ChatService.java                # AI chat service
│   ├── RecipeGenerator.java            # Recipe generation with prompt templates
│   └── MovieRecommender.java           # Movie recommendation service
│
├── src/main/resources/
│   ├── application.properties          # App configuration
│   └── static/                         # Frontend files
│       ├── index.html                  # Chat page
│       ├── recipe.html                 # Recipe generator page
│       ├── movie.html                  # Movie recommender page
│       ├── css/style.css               # Shared styles
│       └── js/
│           ├── chat.js                 # Chat page logic
│           ├── recipe.js               # Recipe page logic
│           └── movie.js                # Movie page logic
│
└── pom.xml                             # Maven dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 17** or higher
- **Maven** (or use the included Maven wrapper)
- **Google Gemini API Key** — [Get one here](https://aistudio.google.com/app/apikey)

### Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/SpringAiDemo.git
   cd SpringAiDemo
   ```

2. **Set your API key as an environment variable**

   **Windows (PowerShell):**
   ```powershell
   setx GOOGLE_GENAI_API_KEY "your-api-key-here"
   ```

   **macOS / Linux:**
   ```bash
   export GOOGLE_GENAI_API_KEY="your-api-key-here"
   ```

   > ⚠️ Restart your terminal after setting the environment variable.

3. **Run the application**

   ```bash
   ./mvnw spring-boot:run
   ```

4. **Open in browser**

   Navigate to [http://localhost:8080](http://localhost:8080)

---

## 📡 API Endpoints

| Method | Endpoint | Parameters | Description |
|--------|----------|-----------|-------------|
| `GET` | `/QueryAI` | `prompt` (required) | General AI chat |
| `GET` | `/Recipe` | `Ingredients` (required), `cuisine` (optional), `dietaryrestrictions` (optional) | Generate a recipe |
| `GET` | `/Recommender` | `Genere` (required), `likes` (optional, repeatable) | Get movie recommendations |

### Example Requests

```bash
# Chat
curl "http://localhost:8080/QueryAI?prompt=What%20is%20Spring%20Boot"

# Recipe
curl "http://localhost:8080/Recipe?Ingredients=chicken,rice&cuisine=Indian"

# Movies
curl "http://localhost:8080/Recommender?Genere=thriller&likes=Inception&likes=Interstellar"
```

---

## 🎨 UI Preview

The frontend features a modern dark theme with:
- Glassmorphism navigation bar
- Gradient accent colors (purple → blue)
- Animated chat bubbles with typing indicators
- Responsive design for mobile and desktop

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Surya**

- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/YOUR_PROFILE)

---

> Built with ❤️ using Spring Boot and Google Gemini AI
