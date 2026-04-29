import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newSearch, setNewSearch] = useState('')

  const InfoPerson = ({person}) => {
    return (<div>{person.name} // +{person.number}</div>)
  }

  const addPerson = (event) => {
    event.preventDefault()
    console.log('button clicked', event.target)
    const personObject = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }
    if (persons.map(person => person.name).includes(personObject.name)) {
      alert(`${personObject.name} is already added to phonebook`)
      return
    }else{
      setPersons(persons.concat(personObject))
      setNewName('')
      setNewNumber('')
    }
  }
  const handleAddName = (event) => {
    setNewName(event.target.value)
  }
  const handleAddNumber = (event) => {
    setNewNumber(event.target.value)
  }
  const handleSearch = (event) => {
    setNewSearch(event.target.value)
    const filterPersons = persons.filter(person => person.name.toLowerCase().includes(newSearch.toLowerCase())) 
    setPersons(filterPersons)
  }
  const PersonForm = () => {
    return(
      <form onSubmit={addPerson}>
        <div>name: <input value={newName} onChange={handleAddName}/></div>
        <div>number: <input value={newNumber} onChange={handleAddNumber}/></div>
        <div><button type="submit">add</button></div>
      </form>
    )
  }
  const Title = ({text}) => {
    return (<h3>{text}</h3>)
  }
  const SearchForm = () => {
    return(<div>
      <form>
        Filter shown with <input value={newSearch} onChange={handleSearch}></input>
      </form>
    </div>)
  }
  return (
    <div>
      <Title text='Phonebook'/>
      <SearchForm />
      <Title text='Add a new person'/>
      <PersonForm />
      <Title text='Rolodex'/>
      {persons.map(person => 
      <InfoPerson key={person.id} person={person}/>
      )}
    </div>
  )
}

export default App