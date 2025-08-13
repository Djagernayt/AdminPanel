import React, { useState, useEffect } from "react";

const NewsManager = () => {
  const [newsList, setNewsList] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [message, setMessage] = useState("");

  const fetchNews = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/news");
      const data = await res.json();
      setNewsList(data);
    } catch (err) {
      console.error("Ошибка загрузки новостей:", err);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleCreateNews = async () => {
    setMessage("");
    try {
      const res = await fetch("https://sitworldstat.link/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          content: newContent,
        }),
      });
      if (!res.ok) throw new Error("Ошибка создания новости");
      setMessage("Новость успешно создана");
      setNewTitle("");
      setNewContent("");
      fetchNews();
    } catch (err) {
      console.error(err);
      setMessage("Ошибка при создании новости");
    }
  };

  const handleDeleteNews = async (newsId) => {
    setMessage("");
    try {
      const res = await fetch(`https://sitworldstat.link/api/news/${newsId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Ошибка удаления новости");
      setMessage("Новость успешно удалена");
      fetchNews();
    } catch (err) {
      console.error(err);
      setMessage("Ошибка при удалении новости");
    }
  };

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Управление новостями</h2>
      
      <div className="bg-white p-6 rounded-md shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Создать новую новость</h3>
        <input
          type="text"
          placeholder="Заголовок"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="border border-gray-300 h-12 w-full rounded px-3 mb-4"
        />
        <textarea
          placeholder="Содержание"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          className="border border-gray-300 w-full rounded px-3 py-2 mb-4"
        ></textarea>
        <button
          onClick={handleCreateNews}
          className="h-12 w-full bg-blue-600 text-white rounded"
        >
          Создать новость
        </button>
        {message && (
          <p className="mt-4 text-center text-green-600">{message}</p>
        )}
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-4">Существующие новости</h3>
        {newsList.length === 0 ? (
          <p>Новостей нет</p>
        ) : (
          <div className="flex space-x-4 overflow-x-auto pb-4">
            {newsList.map((news) => (
              <div
                key={news.id}
                className="min-w-[300px] bg-white p-4 rounded shadow border flex flex-col"
              >
                <h4 className="font-bold text-lg mb-2">{news.title}</h4>
                <p className="text-gray-600 mb-2">{news.content}</p>
                <div className="text-sm text-gray-500 mb-2">
                  {new Date(news.created_at).toLocaleDateString()}
                </div>
                <button
                  onClick={() => handleDeleteNews(news.id)}
                  className="mt-auto px-4 py-2 bg-red-600 text-white rounded"
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsManager;
