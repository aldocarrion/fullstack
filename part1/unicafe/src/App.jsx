import { useState } from "react";

const App = () => {
  // guarda los clics de cada botón en su propio estado
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const [counting, setCounting] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const handleGoodClick = () => {
    setGood(good + 1);
    const newCounting = {
      ...counting,
      good: counting.good + 1,
    };
    setCounting(newCounting);
    console.log(counting);
    console.log(newCounting);
  };

  const handleNeutralClick = () => {
    setNeutral(neutral + 1);
    const newCounting = {
      ...counting,
      neutral: counting.neutral + 1,
    };
    setCounting(newCounting);
    console.log(counting);
    console.log(newCounting);
  };

  const handleBadClick = () => {
    setBad(bad + 1);
    const newCounting = {
      ...counting,
      bad: counting.bad + 1,
    };
    setCounting(newCounting);
    console.log(counting);
    console.log(newCounting);
  };

  const Button = ({onClick, name}) =>{
    return <button onClick={onClick}>{name}</button>
  }

  const StatisticsLine = ({text, value}) =>{
    return <tr><td>{text}</td><td>{value}</td></tr>
  }
  
  const Statistics = (counting) => {
    if (counting.good === 0 && counting.neutral === 0 && counting.bad === 0) {
      return <p>No feedback given</p>
    }else{
      return (
        <table>
          <thead>
            <tr>
              <th>Statistics</th>
            </tr>
          </thead>
          <tbody>
            <StatisticsLine text={"Good:"} value={counting.good}></StatisticsLine>
            <StatisticsLine text={"Neutral:"} value={counting.neutral}></StatisticsLine>
            <StatisticsLine text={"Bad:"} value={counting.bad}></StatisticsLine>
            <StatisticsLine text={"Total:"} value={counting.good + counting.neutral + counting.bad}></StatisticsLine>
            <StatisticsLine text={"Average:"} value={(counting.good - counting.bad) / (counting.good + counting.neutral + counting.bad)}></StatisticsLine>
            <StatisticsLine text={"Positive:"} value={(counting.good / (counting.good + counting.neutral + counting.bad)) * 100 + "%"}></StatisticsLine>
          </tbody> 
        </table>
      )}
  }

  return (
    <div>
      <h1>Give FeedBack</h1>
      <Button onClick={handleGoodClick} name={"Good"}></Button>
      <Button onClick={handleNeutralClick} name={"Neutral"}></Button>
      <Button onClick={handleBadClick} name={"Bad"}></Button>
      <Statistics {...counting}></Statistics>
    </div>
  );
};

export default App;
