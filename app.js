import { createChat } from "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js";

window.addEventListener("DOMContentLoaded", () => {
  const chat = createChat({
    webhookUrl:
      "http://localhost:5678/webhook/84e1e8bf-406d-4baa-b2ee-d2f16273c43b/chat",
    target: "#n8n-chat",
    mode: "embedded",
    defaultLanguage: "he",
    i18n: {
      he: {
        title: "הצ'אט של סניקרס", 
        subtitle: "",
        footer: "",
        getStarted: "New Conversation",
        inputPlaceholder: "כאן המקום להשיב ",
      },
    },
    initialMessages: [
      "שלום, אני סניקי הסוכן ai של סניקרס",
      "מוזמן לשאול אותי שאלות על סניקרס",
    ],
    showWelcomeScreen: false,
    enableStreaming: false,
  });

  // Inject custom HTML into the title area
  setTimeout(() => {
    const titleEl = document.querySelector(".chat-header-title");
    const customContent = document.querySelector("#chat-title-content");
    if (titleEl && customContent) {
      titleEl.innerHTML = customContent.innerHTML;
    }
  }, 500);
});
