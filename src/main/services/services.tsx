import card1 from '../../assets/images/service-card1.png'
import card2 from '../../assets/images/service-card2.png'
import card3 from '../../assets/images/service-card3.png'

import './services.css'

function Service (){
    return(
        <div className="services">
            <h2 className='header11'>Простой дружелюбный сервис</h2>
            <div className='card-container'>
                <div className="card1">
                    <img src={card1} alt="" />
                    <h2>Работает онлайн</h2>
                    <p>Веб-сервис работает везде, где есть интернет. Обновляется бесплатно, автоматически</p>
                </div>
                <div className="card2">
                    <img src={card2} alt="" />
                    <h2>Лёгкий в освоении</h2>
                    <p>Сервис можно освоить за 2 дня, он простой и понятный. Есть подсказки, напоминания</p>
                </div>
                <div className='card3'>
                    <img src={card3} alt="" />
                    <h2>Ускоряет работу</h2>
                    <p>Автозаполнение по ИНН, распознавание накладных, загрузка данных из 1С</p>
                </div>
            </div>
        </div>
    )
}

export default Service