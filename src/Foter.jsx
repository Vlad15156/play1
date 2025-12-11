import React from 'react'
import './input.css'
import LOGO from './img/logo.webp'
import {useNavigate} from 'react-router-dom'
import DropDownFoter from './DropDown_Foter'
const Foter = () => {
  const navigate = useNavigate()

  const aboutHistory = [
    {label: 'Создатели игры', path: '/creators'},
    {label: 'Первая редакция', path: '/first-edition'},
    {label: 'Вторая редакция', path: '/second-edition'},
  ]

  const aboutGame = [
    {label: 'Правила игры', path: '/rules-game'},
    {label: 'Приложение', path: '/application'},
    {label: 'Детективы', path: '/detectives'},
    {label: 'Сценарии', path: '/scenarios'},
    {label: 'Предметы', path: '/items'},
    {label: 'Повреждения и состояние', path: '/damage-and-condition'},
    {label: 'Бестиарий монстров', path: '/bestiary'},
    {label: 'Головоломки', path: '/puzzles'},
  ]
  const aboutAddition = [
    {label: 'Дополнение игры', path: '/addition-game'},
    {label: 'Дополнительные детективы', path: '/addition-detectives'},
    {label: 'Дополнительные сценарии', path: '/addition-scenarios'},
    {label: 'Дополнительные предметы', path: '/addition-items'},
    {label: 'Дополнительные повреждения и состояние', path: '/addition-damage-and-condition'},
    {label: 'Дополнительные бестиарий монстров', path: '/addition-bestiary'},
  ]
  return (
    <div>
      <div>
        <header className="flex-nowrap mx-auto flex justify-around p-2 bg-yellow-600">
            <img src={LOGO} alt=""  className='w-[140px] h-[50px] hover:w-[150px] hover:h-[55px] cursor-pointer' onClick={()=>navigate('/')}/>
            <DropDownFoter title="История" items={aboutHistory}/>
            <DropDownFoter title="Игра" items={aboutGame}/>
            <DropDownFoter title="Дополнение" items={aboutAddition}/>
            <div className="flex flex-nowrap ">
            <input type="text" className="rounded-[20px] border-black h-[40px] mr-2"placeholder = "Поиск" />
            <button className="rounded text-black text-2xl bg-green-400 hover:bg-green-200 h-[45px] w-[138px]">Поиск</button>
            </div>

        </header>
    </div>
    </div>
  )
}

export default Foter