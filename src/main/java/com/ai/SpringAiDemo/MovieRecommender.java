package com.ai.SpringAiDemo;

import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
public class MovieRecommender {
    private final ChatModel chatmodel;

    MovieRecommender(ChatModel chatmodel){
        this.chatmodel = chatmodel;
    }

    public String getRecommendations(String Genere, List<String> likes){
        var template = """
                I want 10 movies/web-series recommendations of the genere {Genere}
                here are the list of movies i liked previously of the same genere {likes}
                please provide me the list of movies or web-series seprately
                """;
        PromptTemplate promptTemplate = new PromptTemplate(template);
        Map<String, Object> params = Map.of("Genere",Genere, "likes", likes);
        Prompt prompt = promptTemplate.create(params);
        return chatmodel.call(prompt).getResult().getOutput().getText();
    }
}
