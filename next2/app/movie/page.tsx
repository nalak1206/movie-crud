'use client';

import {useEffect, useState} from "react";

type Movie = {
  id: number;
  name: string;
  comment: string | null;
  time: number;
}

export default function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const getMovies = async () => {
      const res = await fetch("http://localhost:8080/movies");
      setMovies(await res.json());
    }
    getMovies();
  }, [])

  return (
    <main lang="ko">
      <h1 className={"text-3xl"}>영화 조회</h1>
      {movies.length === 0 && <p>등록된 영화가 없습니다.</p>}
      {movies.map((movie) => (
        <ul key={movie.id} className={"m-1 mb-3 wrap-anywhere"}>
          <li>영화 번호 {movie.id}</li>
          <li>영화명 {movie.name}</li>
          <li>한줄평 {movie.comment}</li>
          <li>상영 시간 {movie.time}분</li>
        </ul>
      ))}
    </main>
  )
}
