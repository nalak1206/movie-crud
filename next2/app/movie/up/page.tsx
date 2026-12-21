'use client';

import {useState} from "react";
import {useRouter} from "next/navigation";

export default function UpdateMovie() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [time, setTime] = useState("");

  const updateMovie = async () => {
    const movie = {name, comment, time: Number(time)};
    const res = await fetch(`http://localhost:8080/updateMovie/${id}`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(movie)
    });
    if (!res.ok) return alert("영화 번호를 확인하세요.");
    setId("");
    setName("");
    setComment("");
    setTime("");
    router.push("/movie");
  }

  return (
    <main lang="ko">
      <h1 className={"text-3xl"}>영화 수정</h1>
      <form action={updateMovie}>
        <label className={"block m-1"}>
          영화 번호 <input className={"border rounded p-1"} type="number" name="id" value={id}
                        required min={1} onChange={(e) => setId(e.target.value)}/>
        </label>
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
        <button className={"m-1 p-1 bg-blue-400 text-black rounded cursor-pointer"}>수정하기</button>
      </form>
    </main>
  )
}
