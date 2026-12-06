import { useEffect, useState } from "react";
import FriendList from "./FriendList";
import AddFriendForm from "./AddFriendForm";
import BillSplitForm from "./BillSplitForm";
import ActionButton from "./ActionButton"; // Corrected import

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  // My addition: friends and balances survive a reload
  const [friendList, setFriendList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eat-n-split-friends")) || initialFriends;
    } catch (e) {
      return initialFriends;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("eat-n-split-friends", JSON.stringify(friendList));
    } catch (e) {}
  }, [friendList]);
  const net = friendList.reduce((sum, f) => sum + f.balance, 0);
  const [isAddFriendVisible, setIsAddFriendVisible] = useState(false);
  const [selectedFriendForBillSplit, setSelectedFriendForBillSplit] =
    useState(null);

  function toggleAddFriendForm() {
    setIsAddFriendVisible((prevState) => !prevState);
    setSelectedFriendForBillSplit(null);
  }

  function addNewFriend(newFriend) {
    setFriendList((prevList) => [...prevList, newFriend]);
  }

  function handleSelectFriend(friend) {
    setSelectedFriendForBillSplit((prevSelected) =>
      prevSelected?.id === friend.id ? null : friend
    );
    setIsAddFriendVisible(false);
  }

  function handleSplitBill(paidByUser, totalBill, payer) {
    const splitAmount =
      payer === "user" ? totalBill - paidByUser : paidByUser - totalBill;

    setFriendList((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriendForBillSplit.id
          ? { ...friend, balance: friend.balance + splitAmount }
          : friend
      )
    );

    setSelectedFriendForBillSplit(null);
  }

  return (
    <>
    <header className='saadi-top'>
      <h1>Eat-'N-Split</h1>
      <p>
        Saadi's bill splitter · overall {net >= 0 ? "you're owed" : "you owe"}{" "}
        <strong>{Math.abs(net)}€</strong>
      </p>
    </header>
    <div className='app'>
      <div className='sidebar'>
        <FriendList
          friends={friendList}
          onFriendSelect={handleSelectFriend}
          activeFriend={selectedFriendForBillSplit}
        />
        {isAddFriendVisible && <AddFriendForm onAddFriend={addNewFriend} />}
        <ActionButton onClick={toggleAddFriendForm}>
          {!isAddFriendVisible ? "Add Friend" : "Close"}
        </ActionButton>
      </div>
      {selectedFriendForBillSplit && (
        <BillSplitForm
          friend={selectedFriendForBillSplit}
          onSplitBill={handleSplitBill}
          key={selectedFriendForBillSplit.id}
        />
      )}
    </div>
    </>
  );
}
