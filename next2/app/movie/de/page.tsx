'use client';

import {useState} from "react";
import {useRouter} from "next/navigation";

export default function DeleteMovie() {
  const router = useRouter();
  const [id, setId] = useState("");

  const deleteMovie = async () => {
    if (!confirm(`${id}번 영화를 삭제하시겠습니까?`)) return;
    const res = await fetch(`http://localhost:8080/deleteMovie/${id}`, {method: "DELETE"});
    if (!res.ok) return alert("영화 번호를 확인하세요.");
    setId("");
    router.push("/movie");
  }

  return (
    <main lang="ko">
      <h1 className={"text-3xl"}>영화 삭제</h1>
      <form action={deleteMovie}>
        <label className={"block m-1"}>
          영화 번호 <input className={"border rounded p-1"} type="number" name="id" value={id}
                        required min={1} onChange={(e) => setId(e.target.value)}/>
        </label>
        <button className={"m-1 p-1 bg-blue-400 text-black rounded cursor-pointer"}>삭제하기</button>
      </form>
    </main>
  )
}
