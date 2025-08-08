import img1 from "../../assets/images/feature2_1.png";
import img2 from "../../assets/images/feature2_2.png";
import "./features2.css";

function Feature2() {
  return (
    <div className="feature2">
      <div className="feature-bg">
        <div className="card">
          <img src={img1} alt="" />
          <div className="feature-text">
            <h2>Графики работ</h2>
            <p>
              Просто загрузите скан в сервис, данные заполнятся в форму
              автоматически
            </p>
          </div>
        </div>
        <div className="card">
          <img src={img2} alt="" />
          <div className="feature-text">
            <h2>Таблицы отчетности</h2>
            <p>
              Просто загрузите скан в сервис, данные заполнятся в форму автоматически
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feature2;
