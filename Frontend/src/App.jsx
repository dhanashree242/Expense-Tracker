import './App.css'
import { useState, useEffect } from 'react'
function App() {
  const [description, setdescription] = useState('')
  const [amount , setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [transactions, setTransactions] = useState([])
   
  const [editingExpenseId, setEditingExpenseId] = useState(null)
  useEffect(() => {
  fetch('http://localhost:8080/api/expenses')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to fetch expenses')
      }
      return response.json()
    })
    .then(data => {
      setTransactions(data)
    })
    .catch(error => {
      console.error('Error fetching expenses:', error)
    })
}, [])
  const filteredTransaction = transactions.filter((transaction) => transaction.description.toLowerCase().includes(searchTerm.toLowerCase()))
  const totalExpenses = transactions.reduce((total, transaction) => {
  return total + Number(transaction.amount)
}, 0)
  const transactionCount = transactions.length
  const averageExpense = transactionCount ===0
  ? 0
  : totalExpenses / transactionCount 
  const handleAddExpense = async (event) => {
    event.preventDefault()

    if(description.trim() === '') {
      alert('Please enter an expense description')
      return
    }
    if (amount === '' || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
  alert('Please enter a valid amount greater than zero')
  return
}
  
    const expenseDetails = {
      description: description,
      amount: Number(amount),
      category: category,
      date:date
    }
    
if (editingExpenseId !== null) {
  try {
    const response = await fetch(
      `http://localhost:8080/api/expenses/${editingExpenseId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(expenseDetails)
      }
    )

    if (!response.ok) {
      throw new Error('Failed to update expense')
    }

    const updatedExpense = await response.json()

    setTransactions(
      transactions.map((transaction) =>
        transaction.id === editingExpenseId
          ? updatedExpense
          : transaction
      )
    )

    setEditingExpenseId(null)

  } catch (error) {
    console.error('Error updating expense:', error)
    alert('Could not update expense')
    return
  }
}
 
else {
  try {
    const response = await fetch('http://localhost:8080/api/expenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(expenseDetails)
    })

    if (!response.ok) {
      throw new Error('Failed to save expense')
    }

    const savedExpense = await response.json()

    setTransactions((previousTransactions) => [
  ...previousTransactions,
  savedExpense
])

  } catch (error) {
    console.error('Error adding expense:', error)
    alert('Could not save expense. Please try again.')
    return
  }

}

   
    setdescription('')
    setAmount('')
    setCategory('')
    setDate('')
  }
  const handleEditExpense = (transaction) => {
    setEditingExpenseId(transaction.id)
    setdescription(transaction.description)
    setAmount(transaction.amount)
    setCategory(transaction.category)
    setDate(transaction.date)
  }
  const handleCancelEdit = () => {
          setEditingExpenseId(null)
          setdescription('')
          setAmount('')
          setCategory('')
          setDate('')
  }
  
const handleDeleteExpense = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:8080/api/expenses/${id}`,
      {
        method: 'DELETE'
      }
    )

    if (!response.ok) {
      throw new Error('Failed to delete expense')
    }

    setTransactions((previousTransactions) =>
  previousTransactions.filter((transaction) => transaction.id !== id)
)

  } catch (error) {
    console.error('Error deleting expense:', error)
    alert('Could not delete expense')
  }
}

  

  return (
    <div>
    <h1>Expense Tracker</h1>
    <p>Track your money,your way!</p>
    <div className='summary-container'>
    <div className='summary-card'>
      <p>Total Expenses</p>
      <h2>Rs {totalExpenses}/-</h2>
      </div>
      <div className='summary-card'>
        <p>transaction</p>
        <h2>{transactionCount}</h2>
      </div>
      <div className='summary-card'>
        <p>Average Expenses</p>
        <h2>Rs {averageExpense.toFixed(2)}</h2>
      </div>
      
    </div>
    <div className='transaction-section'>
      <h2>Recent transactions</h2>
      <div className='search-container'>
        <input 
        type='text'
        placeholder='Search Expenses'
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
      <div className='transaction-row transaction-header'>
        <p>description</p>
        <p>Amount</p>
        <p>Category</p>
        <p>Date</p>
        <p>Actions</p>
        </div>
        {filteredTransaction.map((transaction)=>(
      <div className='transaction-row' key={transaction.id}>
        <p>{transaction.description}</p>
        <p>Rs {transaction.amount}</p>
        <p>{transaction.category}</p>
        <p>{transaction.date}</p>

        <div className='transaction-actions'>
        <button onClick={() => handleEditExpense(transaction)}>
          edit
        </button>
        
        
        <button onClick={() => handleDeleteExpense(transaction.id)}>
          Delete
        </button>
        </div>
        </div>
        
    ))
    }

    <div className='expense-form'>
      <h2>Add Expense</h2>
      <form onSubmit={handleAddExpense}>
        <div className='form-group'>
        <label>description</label>
        <input 
        type='text'
        placeholder='eg food'
        value={description}
        onChange={(event) => setdescription(event.target.value)}></input>
        </div>
        <div className='form-group'>
        <label>Amount</label>
        <input type='number' 
        placeholder='eg Rs150'
        value={amount}
        onChange={(event) => setAmount(event.target.value)}></input>
        </div>
        <div className='form-group'>
        <label>Category</label>
        <select 
        value={category}
        onChange={(event) => setCategory(event.target.value)}>
          <option value="">Select category</option>
          <option>Shopping</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Stationary</option>
          <option>Skin care</option>
        </select>
        </div>
        <div className='form-group'>
        <label>Date</label>
        <input type='date'
        value={date}
        onChange={(event) => setDate(event.target.value)}/>
        </div>
        <button type='submit'>
          {editingExpenseId !==null ? 'update Expense' : 'Add Expense'}
          </button>
          {editingExpenseId !== null && (
            <button type='button' onClick={handleCancelEdit}>
              Cancel Edit
            </button>
          )}
      </form>
      </div>
    </div>
    </div>
  )
}
export default App
