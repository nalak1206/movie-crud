package com.example.sp3;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
public class MovieController {

    private final Map<Integer, Movie> movies = new LinkedHashMap<>();
    private int num = 1;

    @GetMapping("/movies")
    public synchronized List<Movie> getMovies() {
        return List.copyOf(movies.values());
    }

    @PostMapping("/addMovie")
    public synchronized String addMovie(@RequestBody Movie movie) {
        movie.setId(num++);
        movies.put(movie.getId(), movie);
        return "영화를 등록했습니다.";
    }

    @PostMapping("/updateMovie/{id}")
    public synchronized ResponseEntity<String> updateMovie(@PathVariable int id, @RequestBody Movie movie) {
        movie.setId(id);
        if (movies.replace(id, movie) == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok("영화를 수정했습니다.");
    }

    @DeleteMapping("/deleteMovie/{id}")
    public synchronized ResponseEntity<String> deleteMovie(@PathVariable int id) {
        if (movies.remove(id) == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok("영화를 삭제했습니다.");
    }
}
