import { useState } from "react";
import ActionButton from "./ActionButton";

function AddFriendForm({ onAddFriend }) {
  const [friendName, setFriendName] = useState("");
  const [friendImage, setFriendImage] = useState("");

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!friendName || !friendImage) return;

    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name: friendName,
      image: `${friendImage}?u=${id}`,
      balance: 0,
    };

    onAddFriend(newFriend);
    setFriendName("");
    setFriendImage("");
  }

  return (
    <form className='form-add-friend' onSubmit={handleFormSubmit}>
      <label>Enter Name</label>
      <input
        type='text'
        placeholder='Enter Friend Name'
        value={friendName}
        onChange={(e) => setFriendName(e.target.value)}
      />

      <label>Enter IMG URL</label>
      <input
        type='text'
        placeholder='IMG URL'
        value={friendImage}
        onChange={(e) => setFriendImage(e.target.value)}
      />

      <ActionButton>Add</ActionButton>
    </form>
  );
}

export default AddFriendForm;
