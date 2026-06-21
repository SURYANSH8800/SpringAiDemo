package com.ai.SpringAiDemo;
import java.util.List;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.util.Map;

@RestController
public class GenAiController {

    private final ChatService chatservice;
    private final RecipeGenerator recipegenerator;
    private final MovieRecommender movieRecommender;



    public GenAiController(ChatService chatservice, RecipeGenerator recipegenerator, MovieRecommender movieRecommender) {
        this.chatservice = chatservice;
        this.recipegenerator = recipegenerator;
        this.movieRecommender = movieRecommender;
    }

//marking this as end points by @getmapping and

    @GetMapping("QueryAI")
    public String getResponse(@RequestParam String prompt){
        return chatservice.getResponse(prompt);
    }

    @GetMapping("Recipe")
    public String recipecreator(@RequestParam String Ingredients,@RequestParam(defaultValue = "any") String cuisine, @RequestParam(defaultValue =  "none") String dietaryrestrictions){

        return recipegenerator.createRecipe(Ingredients,cuisine,dietaryrestrictions);
    }
    @GetMapping("Recommender")
    public String recommender(@RequestParam String Genere, @RequestParam(defaultValue = "no likes by me recommend top 10 of all time") List<String> likes){
        return movieRecommender.getRecommendations(Genere,likes);

    }
}
