package com.ai.SpringAiDemo;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.google.genai.GoogleGenAiChatOptions;
import org.springframework.stereotype.Service;


@Service
public class ChatService {
    private final ChatModel chatmodel;
    public ChatService(ChatModel chatmodel){
        this.chatmodel = chatmodel;
    }
    public String getResponse(String prompt){
        return  chatmodel.call(
                new Prompt(
                        prompt,
                        GoogleGenAiChatOptions.builder()
                                .temperature(0.4)
                                .build()
                )).getResult().getOutput().getText();
    }
}
