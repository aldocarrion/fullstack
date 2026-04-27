import { use, useState } from "react";

const Button = (props) => {
  return <button onClick={props.onClick}>{props.text}</button>;
};
const Votes = (props) => {
  return (
    <p>
      {props.text} has {props.votes} votes
    </p>
  );
};

const AnecdoteOfDay = (props) => {
  return (
    <div>
      <h3>Anecdote with most Votes</h3>
      <p>{props.anecdote}</p>
      <p>has {props.votes} votes</p>
    </div>
  );
};

const AreaBotones = (props) => {
  return (
    <div>
      <Button onClick={props.onClickNext} text="Next Anecdote"></Button>
      <Button onClick={props.onClickVote} text="Vote"></Button>
    </div>
  );
};

const App = () => {
  const anecdotes = [
    "If it hurts, do it more often.",
    "Adding manpower to a late software project makes it later!",
    "The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Premature optimization is the root of all evil.",
    "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    "The only way to go fast, is to go well.",
  ];
  const [votes, setVotes] = useState({
    one: 0,
    two: 0,
    three: 0,
    four: 0,
    five: 0,
    six: 0,
    seven: 0,
    eigth: 0,
  });

  const [selected, setSelected] = useState(0);

  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * anecdotes.length);
    setSelected(randomIndex);
  };

  const handleVote = () => {
    const copy = { ...votes };
    console.log("voting for ", selected + 1);
    switch (selected) {
      case 0:
        copy.one += 1;
        break;
      case 1:
        copy.two += 1;
        break;
      case 2:
        copy.three += 1;
        break;
      case 3:
        copy.four += 1;
        break;
      case 4:
        copy.five += 1;
        break;
      case 5:
        copy.six += 1;
        break;
      case 6:
        copy.seven += 1;
        break;
      case 7:
        copy.eigth += 1;
        break;
    }
    setVotes(copy);
    console.log(copy);
  };

  const getAnecdoteOfDay = () => {
    const votesArray = Object.values(votes);
    const maxVotes = Math.max(...votesArray);
    const indexOfMax = votesArray.indexOf(maxVotes);
    return anecdotes[indexOfMax];
  };

  return (
    <div>
      <h1>Anecdote of the Day</h1>
      <h3>{anecdotes[selected]}</h3>
      
      <h4><AreaBotones onClickNext={handleClick} onClickVote={handleVote}></AreaBotones></h4>
      <Votes
        text="This anecdote"
        votes={Object.values(votes)[selected]}
      ></Votes>
      <AnecdoteOfDay
        anecdote={getAnecdoteOfDay()}
        votes={Math.max(...Object.values(votes))}
      ></AnecdoteOfDay>
    </div>
  );
};

export default App;
