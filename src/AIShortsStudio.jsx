import { useState } from "react";

function AIShortsStudio() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [videoUrl, setVideoUrl] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleGenerate = () => {
    if (!image || !text) {
      alert("이미지와 텍스트를 모두 넣어주세요!");
      return;
    }

    // ⚡ 실제 AI 영상 합성은 나중에 API 연결 필요
    // 지금은 임시로 미리보기 느낌
    setVideoUrl("https://samplelib.com/lib/preview/mp4/sample-5s.mp4");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🎬 AI 쇼츠 제작 스튜디오</h1>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-md space-y-4">
        {/* 이미지 업로드 */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4
                     file:rounded-full file:border-0 file:text-sm file:font-semibold
                     file:bg-indigo-600 file:text-white hover:file:bg-indigo-500"
        />

        {image && (
          <img
            src={image}
            alt="preview"
            className="rounded-lg w-full h-48 object-cover"
          />
        )}

        {/* 텍스트 입력 */}
        <textarea
          placeholder="영상에 들어갈 문장을 입력하세요"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-700 text-white"
          rows="3"
        />

        {/* 버튼 */}
        <button
          onClick={handleGenerate}
          className="w-full bg-indigo-600 hover:bg-indigo-500 p-3 rounded-lg font-bold"
        >
          쇼츠 만들기 🚀
        </button>

        {/* 결과 미리보기 */}
        {videoUrl && (
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            className="w-full rounded-lg mt-4"
          />
        )}
      </div>
    </div>
  );
}

export default AIShortsStudio;
