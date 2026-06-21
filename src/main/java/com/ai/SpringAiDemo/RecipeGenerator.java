package com.ai.SpringAiDemo;

import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class RecipeGenerator {
    private final ChatModel chatmodel;
    RecipeGenerator(ChatModel chatmodel){
        this.chatmodel = chatmodel;
    }
    public String createRecipe(String Ingredients, String cusine, String dietaryRestrictions){
        var template = """
                I want to create a dish using these ingredients {Ingredients}.
                the type of cusine i prefer is {cusine}.
                the dietary restrictions i am having are {dietaryRestrictions}.
                Please provide the detailed recipe including tittle, list of Ingredients and cooking restrictions.
                """;
        PromptTemplate prompttemplate = new PromptTemplate(template);
        Map<String, Object> params = Map.of("Ingredients",Ingredients,"cusine",cusine,"dietaryRestrictions",dietaryRestrictions);
        Prompt prompt = prompttemplate.create(params);
        return chatmodel.call(prompt).getResult().getOutput().getText();

    }
}
