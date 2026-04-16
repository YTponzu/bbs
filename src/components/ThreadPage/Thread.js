import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import getThreadNameById from "../../scripts/getThreadNameById";

import TwoDivisionsLayout from "./TwoDivisionsLayout";
import PostsSide from "./PostsSide";
import PostFormSide from "./PostFormSide";

const isValidId = (id) => /^[a-zA-Z0-9_-]+$/.test(id);

const Thread = () => {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState({});
  const { id } = useParams();

  useEffect(() => {
    if (!isValidId(id)) return;
    fetch(`https://railway.bulletinboard.techtrain.dev/threads/${encodeURIComponent(id)}/posts`)
      .then(response => {
        if (!response.ok) throw new Error("Failed to load posts");
        return response.json();
      })
      .then(data => setPosts(data))
      .catch(error => console.error(error));
  }, [id]);

  useEffect(() => {
    if (!isValidId(id)) return;
    getThreadNameById(id).then((name) => setTitle(name)).catch(error => console.error(error));
  }, [id]);
  
  return (
    <TwoDivisionsLayout
      children={{ left: <PostsSide title={title} posts={posts} />, right: <PostFormSide id={id} /> }}
      ratio={{ lr: 2, rr: 1 }}
    />
  );
};

export default Thread;