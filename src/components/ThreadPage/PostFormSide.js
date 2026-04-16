import React from "react";
import styled from "styled-components";

const PostForm = styled.form`
  width: 80%;
  margin: 0 auto;
`;

const PostMessage = styled.textarea`
  resize: vertical;
  font-size: 20px;
  width: 100%;
  min-height: 200px;
  box-sizing: border-box;
  border: none;
  margin: 64px 0;
  padding: 16px;
`;

const PostBtn = styled.button`
  background-color: #66d48b;
  width: 100%;
  font-size: 30px;
  color: #fff;
  border: none;
  padding: 24px;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background-color: #4dbf74;
  }
`;

const isValidId = (id) => /^[a-zA-Z0-9_-]+$/.test(id);
const MAX_POST_LENGTH = 1000;

const PostFormSide = ({ id }) => {
  const textareaRef = React.useRef(null);

  const postMessage = (e) => {
    e.preventDefault();

    if (!isValidId(id)) return;

    const message = textareaRef.current.value.trim();
    if (message === "") {
      alert("メッセージを入力してください");
      return;
    }
    if (message.length > MAX_POST_LENGTH) {
      alert(`メッセージは${MAX_POST_LENGTH}文字以内で入力してください`);
      return;
    }

    fetch(
      `https://railway.bulletinboard.techtrain.dev/threads/${encodeURIComponent(id)}/posts`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post: message })
      }
    ).then((res) => {
      if (!res.ok) throw new Error("Failed to post message");
      window.location.reload();
    }).catch((error) => {
      console.error(error);
      alert("投稿に失敗しました");
    });
  };

  return (
    <PostForm onSubmit={postMessage} method="POST">
      <PostMessage ref={textareaRef} placeholder="投稿しよう！" maxLength={MAX_POST_LENGTH} />
      <PostBtn type="submit">投稿</PostBtn>
    </PostForm>
  );
};

export default PostFormSide;