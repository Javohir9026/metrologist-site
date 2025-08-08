import "./footer.css";

function Footer() {
  return (
    <div className="footer">
      <div className="footer-container">
        <div className="column1">
          <div className="footer-card company">
            <h2 className="company-head">Компания</h2>
            <div className="p">
              <p>Каталог Компания</p>
              <p>Пресс Релизы</p>
              <p>Публикации</p>
            </div>
          </div>
          <div className="footer-card catalog-ci">
            <h2 className="company-head">Компания</h2>
            <div className="p">
              <p>Каталог Компания</p>
              <p>Пресс Релизы</p>
              <p>Публикации</p>
            </div>
          </div>
        </div>
        <div className="footer-card news">
          <h2 className="news-head">Новости</h2>
          <div className="p">
            <p>Каталог Компания</p>
            <p>Пресс Релизы</p>
            <p>Публикации</p>
            <p>Каталог Компания</p>
            <p>Пресс Релизы</p>
            <p>Публикации</p>
          </div>
        </div>
        <div className="footer-card SPK">
          <h2 className="SPK-head">Справочник</h2>
          <div className="p">
            <p>Каталог Компания</p>
            <p>Пресс Релизы</p>
            <p>Публикации</p>
            <p>Каталог Компания</p>
            <p>Публикации</p>
          </div>
        </div>
        <div className="footer-card SMS">
          <h2 className="SMS-head">Собщество</h2>
          <div className="p">
            <p>Каталог Компания</p>
            <p>Пресс Релизы</p>
            <p>Публикации</p>
            <p>Каталог Компания</p>
          </div>
        </div>
        <div className="footer-card Vacancy">
          <h2 className="VAC-head">Ваканции</h2>
          <div className="p">
            <p>Каталог Компания</p>
            <p>Пресс Релизы</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
