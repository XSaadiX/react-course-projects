import Friend from "./Friend";

function FriendList({ friends, onFriendSelect, activeFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          handleSelectBtn={onFriendSelect}
          isSelected={activeFriend?.id === friend.id}
        />
      ))}
    </ul>
  );
}

export default FriendList;
