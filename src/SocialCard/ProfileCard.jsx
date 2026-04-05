function ProfileCard({ name, role, bio }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        width: "200px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        backgroundColor: 'white'
      }}
    >
      <h2 style={{ margin: "10px 0",color:'black' }}>{name}</h2>
      <p style={{ fontWeight: "bold", color: "#555" }}>{role}</p>
      <p style={{ fontSize: "14px", color: "#777" }}>{bio}</p>
    </div>
  );
}

export default ProfileCard;