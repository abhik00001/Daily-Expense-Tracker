import React, { useEffect, useState } from 'react'
import Navbar from '../header/navbar'
import { useNavigate } from 'react-router'
import axios from 'axios'
import {Pie} from 'react-chartjs-2'
import {Chart , ArcElement , Tooltip , Legend } from 'chart.js'

Chart.register(ArcElement,Tooltip,Legend)
const Dashboard = () => {

  
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))
  const [expenses,setExpenses] = useState([])
  const fetchData = async ()=>{
    try{
      const response = await axios.get(`http://localhost:8000/api/manage_expense/${user.id}`)
      setExpenses(response.data.data)
      calculateSum(response.data.data)
    }catch (err){
      console.log(err);
      
    }
  }
  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
    fetchData()
  }, [])
  
  const generateColors = (expenses)=>{
    const colors = [] 
    for (let i=0;i < expenses ; i++){
      colors.push(`hsl(${(i*360)/expenses},70%,60%)`)
    }
    return colors
  }
  const pieData = {
    labels : expenses.map(expense => expense.expenseItem),
    datasets : [
      {
        label : 'Expense Cost',
        data : expenses.map(expense => expense.expenseCost ),
        backgroundColor : 
        generateColors(expenses.length),
        // [
          // 'red','blue','green','yellow','violet','pink'
        // ]
        borderWidth : 2
      }
    ]
  }
  const [today,setToday] = useState(0)
  const [yesterday,setYesterday] = useState(0)
  const [last7days,setLast7days] = useState(0)
  const [last30days,setLast30days] = useState(0)
  const [currentYear,setCurrentYear] = useState(0)
  const [grandTotal,setGrandTotal] = useState(0)

  const calculateSum = (data) =>{
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)
    const last7days = new Date()
    last7days.setDate(today.getDate() - 7)
    const last30days = new Date()
    last30days.setDate(today.getDate() - 30)
    const currentYear = today.getFullYear()

    let todaySum = 0 , yesterdaySum = 0 ,last7daysSum = 0,last30daysSum = 0 , currentYearSum = 0 , grandTotal = 0
    data.forEach((item)=>{
      const date = new Date(item.expenseDate)
      const amount = parseFloat(item.expenseCost) || 0

      if (date.toDateString() === today.toDateString()) {todaySum += amount}
      if (date.toDateString() === yesterday.toDateString()) {yesterdaySum += amount}
      if (date >= last7days && date<= today) {last7daysSum += amount}
      if (date >= last30days && date <= today) {last30daysSum += amount}
      if (date.getFullYear() === currentYear ) {currentYearSum += amount}
      grandTotal += amount
    })
    setToday(todaySum)
    setYesterday(yesterdaySum)
    setLast7days(last7daysSum)
    setLast30days(last30daysSum)
    setCurrentYear(currentYearSum)
    setGrandTotal(grandTotal)
  }
  
  return (
    <div className='container mt-3'>
      {/* <h1><u>Dashboard</u></h1> */}
      <div className='border shadow rounded-4 text-center'>
        <h3 className='mt-4'>Welcome, <strong className='text-primary'><u>{user?.fullName.toUpperCase()}</u></strong>.</h3>
        <p className='text-muted'>Here is your expense overview.</p>
        <div className='row g-4 p-2'>
            <div className="col-md-4">
              <div className="card bg-primary text-white border" style={{height:'100px'}}>
                <div className="card-body">
                  <h5 className='card-title'> <i className='fas fa-calendar-day me-2'></i>Today's Expense</h5>
                  <p className="card-text fs-5"><i className='fas fa-inr'></i>{today}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-warning text-white border" style={{height:'100px'}}>
                <div className="card-body">
                  <h5 className='card-title'><i className='fas fa-calendar-minus me-2'></i>Yesterdays's Expense</h5>
                  <p className="card-text fs-5"><i className='fas fa-inr me-2'></i>{yesterday}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-success text-white border" style={{height:'100px'}}>
                <div className="card-body">
                  <h5 className='card-title'><i className='fas fa-calendar-week me-2'></i>Last 7 day's Expense</h5>
                  <p className="card-text fs-5"><i className='fas fa-inr'></i>{last7days}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-info text-white border" style={{height:'100px'}}>
                <div className="card-body">
                  <h5 className='card-title'><i className='fas fa-calendar-alt me-2'></i>Last 30 day's Expense</h5>
                  <p className="card-text fs-5"><i className='fas fa-inr'></i>{last30days}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-secondary text-white border" style={{height:'100px'}}>
                <div className="card-body">
                  <h5 className='card-title'><i className='fas fa-calendar me-2'></i>Current Year Expense</h5>
                  <p className="card-text fs-5"><i className='fas fa-inr'></i>{currentYear}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-danger text-white border" style={{height:'100px'}}>
                <div className="card-body">
                  <h5 className='card-title'><i className='fas fa-wallet me-2'></i>Total Expense</h5>
                  <p className="card-text fs-5"><i className='fas fa-inr'></i>{grandTotal}</p>
                </div>
              </div>
            </div>
        </div>
      <hr />
      </div>
      <div className='mt-3 text-center m-auto' style={{width:'400px' , height:'400px'}}>
        <h4>Expense Chart</h4>
        <Pie data={pieData}/>
      </div>
    </div>
  )
}

export default Dashboard
