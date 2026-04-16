import { StyledButton } from './ComponentStyle';

const MAX_TITLE_LENGTH = 100;
const isValidId = (id) => /^[a-zA-Z0-9_-]+$/.test(id);

const CreateThreadButton = ({ title }) => {
  const threadTitle = title.trim();

  const createThread = () => {
    if (threadTitle.length < 1) {
      alert("スレッド名を入力してください");
      return;
    }
    if (threadTitle.length > MAX_TITLE_LENGTH) {
      alert(`スレッド名は${MAX_TITLE_LENGTH}文字以内で入力してください`);
      return;
    }

    fetch(
      "https://railway.bulletinboard.techtrain.dev/threads",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: threadTitle })
      }
    ).then((res) => {
      if (!res.ok) {
        throw new Error("Failed to create a thread");
      }
      return res.json();
    }).then((data) => {
      if (!data.id || !isValidId(String(data.id))) {
        throw new Error("Invalid thread ID in response");
      }
      window.location.href = `/thread/${encodeURIComponent(data.id)}`;
    }).catch((error) => {
      console.error(error);
      alert("スレッドの作成に失敗しました");
    });
  };

  return (
    <StyledButton onClick={createThread}>作成</StyledButton>
  );
}

export default CreateThreadButton;