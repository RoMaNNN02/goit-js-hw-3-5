export const ThirdTask = ({ friends }) => {
  return (
    <ul className="friend-list">
      {friends.map(({ avatar, name, isOnline, id }) => {
        let statusColor;
        let status;
        if (isOnline === true) {
          statusColor = "green";
          status = "online";
        } else {
          statusColor = "red";
          status = "offline";
        }
        return (
          <li key={id} className="item">
            <span style={{ color: statusColor }} className="status">
              {status}
            </span>
            <img className="avatar" src={avatar} alt="User avatar" width="48" />
            <p className="name">{name}</p>
          </li>
        );
      })}
    </ul>
  );
};
