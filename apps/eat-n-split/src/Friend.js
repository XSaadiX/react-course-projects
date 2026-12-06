import ActionButton from "./ActionButton";

function Friend({ friend, handleSelectBtn, isSelected }) {
  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>

      {/* Display when the user owes the friend */}
      {friend.balance < 0 && (
        <p className='red'>
          You owe {friend.name} {Math.abs(friend.balance)}
        </p>
      )}

      {/* Display when the friend owes the user */}
      {friend.balance > 0 && (
        <p className='green'>
          {friend.name} owes you {friend.balance}
        </p>
      )}

      {/* Display when neither owes anything */}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}

      <ActionButton onClick={() => handleSelectBtn(friend)}>
        {isSelected ? "Close" : "Open"}
      </ActionButton>
    </li>
  );
}

export default Friend;
