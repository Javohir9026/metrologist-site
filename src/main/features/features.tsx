import img1 from "../../assets/images/feature1.png";
import img2 from "../../assets/images/feature2.png";
import img3 from "../../assets/images/feature3.png";
import img4 from "../../assets/images/feature4.png";

import "./features.css";
function Features() {
  return (
    <div className="feature-container">
      <div className="features">
        <div className="card">
          <div className="icon">
            <img src={img1} alt="" />
          </div>
          <div className="text">
            <h3>Учет оборудования</h3>
            <p>
              Просто загрузите скан в сервис, данные заполнятся в форму
              автоматически
            </p>
          </div>
        </div>

        <div className="card">
          <div className="icon">
            <img src={img2} alt="" />
          </div>
          <div className="text">
            <h3>Управление кадрами</h3>
            <p>
              Просто загрузите скан в сервис, данные заполнятся в форму
              автоматически
            </p>
          </div>
        </div>

        <div className="card">
          <div className="icon">
            <img src={img3} alt="" />
          </div>
          <div className="text">
            <h3>Управление документацией</h3>
            <p>
              Просто загрузите скан в сервис, данные заполнятся в форму
              автоматически
            </p>
          </div>
        </div>

        <div className="card">
          <div className="icon">
            <img src={img4} alt="" />
          </div>
          <div className="text">
            <h3>Управление помещениями</h3>
            <p>
              Просто загрузите скан в сервис, данные заполнятся в форму
              автоматически
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
