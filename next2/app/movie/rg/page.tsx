'use client';

import {useState} from "react";
import {useRouter} from "next/navigation";

export default function AddMovie() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [time, setTime] = useState("");

  const addMovie = async () => {
    const movie = {name, comment, time: Number(time)};
    const res = await fetch("http://localhost:8080/addMovie", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(movie)
    });
    if (!res.ok) return alert("영화 등록에 실패했습니다.");
    setName("");
    setComment("");
    setTime("");
    router.push("/movie");
  }

  return (
    <main lang="ko">
      <h1 className={"text-3xl"}>영화 등록</h1>
      <form action={addMovie}>
        <label className={"block m-1"}>
          영화명 <input className={"border rounded p-1"} name="name" value={name}
                     required onChange={(e) => setName(e.target.value)}/>
        </label>
        <label className={"block m-1"}>
          한줄평 <input className={"border rounded p-1"} name="comment" value={comment}
                     onChange={(e) => setComment(e.target.value)}/>
        </label>
        <label className={"block m-1"}>
          상영 시간(분) <input className={"border rounded p-1"} type="number" name="time" value={time}
                           required min={1} onChange={(e) => setTime(e.target.value)}/>
        </label>
        <button className={"m-1 p-1 bg-blue-400 text-black rounded cursor-pointer"}>등록하기</button>
      </form>
    </main>
  )
}
