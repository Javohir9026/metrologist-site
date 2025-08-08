import img1 from "../../assets/images/help1.png";
import img2 from "../../assets/images/help2.png";
import img3 from "../../assets/images/help3.png";

import "./help.css";

function Help() {
  return (
    <div className="help">
      <div className="help-container">
        <h2 className="help-header">Поможем, подскажем</h2>
        <div className="help-cards">
          <div className="help-card">
            <img src={img1} alt="" />
            <div className="help-texts">
              <h2>Шаблоны документов</h2>
              <p>
                Веб-сервис работает везде, где есть интернет. Обновляется
                бесплатно, автоматически
              </p>
            </div>
          </div>
          <div className="help-card">
            <img src={img2} alt="" />
            <div className="help-texts">
              <h2>Нормативная база</h2>
              <p>
                Сервис можно освоить за 2 дня, он простой и понятный. Есть
                подсказки, напоминания
              </p>
            </div>
          </div>
          <div className="help-card">
            <img src={img3} alt="" />
            <div className="help-texts">
              <h2>Техподдержка</h2>
              <p>
                Автозаполнение по ИНН, распознавание накладных, загрузка данных
                из 1С
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;
