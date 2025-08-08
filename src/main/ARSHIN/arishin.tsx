import "./arishin.css";
import img1 from "../../assets/images/arishin1.png";
import img2 from "../../assets/images/arishin2.png";
import img3 from "../../assets/images/arishin3.png";

function Arishin() {
  return (
    <div className="arishin">
      <div className="arishin-container">
        <div>
          <h2 className="header-arishin">
            Синхронизация данных с ФГИС «Аршин»
          </h2>
        </div>
        <div className="cards">
          <div className="card">
            <img src={img1} alt="" />
            <h2>Результаты поверки</h2>
          </div>
          <div className="card">
            <img src={img2} alt="" />
            <h2>ГЭТ</h2>
          </div>
          <div className="card">
            <img src={img3} alt="" />
            <h2>ГРСИ</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Arishin;
