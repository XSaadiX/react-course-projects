import { useState } from "react";
import ActionButton from "./ActionButton";

function BillSplitForm({ friend, onSplitBill }) {
  const [totalBill, setTotalBill] = useState("");
  const [userExpense, setUserExpense] = useState("");
  const [payer, setPayer] = useState("user");
  const friendExpense = totalBill ? totalBill - userExpense : "";

  function handleSubmit(e) {
    e.preventDefault();

    // Ensure that both totalBill and userExpense are numbers
    const numericTotalBill = Number(totalBill);
    const numericUserExpense = Number(userExpense);

    // Check for invalid input (NaN)
    if (isNaN(numericTotalBill) || isNaN(numericUserExpense)) {
      console.error("Invalid input: totalBill or userExpense is not a number");
      return;
    }

    const amountToAdjust =
      payer === "user"
        ? numericTotalBill - numericUserExpense
        : numericUserExpense - numericTotalBill;

    // Call onSplitBill with the correctly parsed numbers
    onSplitBill(numericUserExpense, numericTotalBill, payer);
  }

  return (
    <form className='form-split-bill' onSubmit={handleSubmit}>
      <h2>Split a bill with {friend.name}</h2>

      <label>Bill Value</label>
      <input
        type='text'
        placeholder='Enter the bill value'
        value={totalBill}
        onChange={(e) => setTotalBill(e.target.value)} // Keep as string initially
      />

      <label>Your expense</label>
      <input
        type='text'
        placeholder='Enter Your expense'
        value={userExpense}
        onChange={(e) => setUserExpense(e.target.value)} // Keep as string initially
      />

      <label>{friend.name}'s expense</label>
      <input type='text' disabled value={friendExpense} />

      <label>Who's paying</label>
      <select value={payer} onChange={(e) => setPayer(e.target.value)}>
        <option value='user'>You</option>
        <option value={friend.name}>{friend.name}</option>
      </select>

      <ActionButton>Split</ActionButton>
    </form>
  );
}

export default BillSplitForm;
