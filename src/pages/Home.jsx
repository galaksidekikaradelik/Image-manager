import UploadBox from "../components/UploadBox";
import ImageList from "../components/ImageList";
import "../styles.css";

export default function Home() {
  return (
    <main className="home-main">
      <div className="home-header">
        <h1 className="home-title">Şəkil Meneceri</h1>
        <p className="home-subtitle">
          Şəkilləri yükləyin, metadata-nı idarə edin, qruplara bölün
        </p>
        <p></p>
      </div>

      <UploadBox />
      <ImageList />
    </main>
  );
}