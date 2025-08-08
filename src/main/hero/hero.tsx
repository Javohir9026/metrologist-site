import "./hero.css";
import hero from "../../assets/images/hero.png";
import arrow from "../../assets/images/arrow.png";
import hero2 from "../../assets/images/hero_2.png";

function Hero() {
  return (
    <div className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h2>Кабинет метролога</h2>
          <p>
            Онлайн-сервис для сопровождения деятельности метрологических
            лабораторий
          </p>
          <button>Попробовать бесплатно</button>
        </div>
        <div className="hero-img">
          <img src={hero} alt="" />
        </div>
      </div>
      <div className="hero-card-container">
        <div className="card">
          <div className="card-head">
            <h2>Главному метрологу</h2>
            <img src={arrow} alt="" />
          </div>
          <p>
            Легко заводить первичку, работать с бухгалтером или вести учет
            самому
          </p>
        </div>
        <div className="card">
          <div className="card-head">
            <h2>Главному метрологу</h2>
            <img src={arrow} alt="" />
          </div>
          <p>
            Легко заводить первичку, работать с бухгалтером или вести учет
            самому
          </p>
        </div>
      </div>
    </div>
  );
}

function Hero2() {
  return (
    <div className="hero2">
      <div className="hero2-bg">
        <div className="hero2-texts">
          <h2>Резервное копирование данных</h2>
          <p>
            Сервер хранения данных наших клиентов надёжно защищён,
            а персональные данные зашифрованы. Если прервётся оплата, перестанет
            работать интернет или случится сбой в сервисе — данные не пропадут.
          </p>
        </div>
        <div className="hero2-image">
          <img src={hero2} alt="" />
        </div>
      </div>
    </div>
  );
}
export { Hero, Hero2 };
