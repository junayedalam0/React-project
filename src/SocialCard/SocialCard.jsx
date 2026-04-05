import { useState } from "react";

const SocialCard = () => {
  const [profiles, setProfiles] = useState([
    { id: 1, name: "Junayed", role: "Web Developer", likes: 0 },
    { id: 2, name: "Arabi", role: "Web Designer", likes: 1 },
    { id: 3, name: "Rabbi", role: "Canva", likes: 2 },
  ]);

  const toggleLike = (id) => {
    setProfiles(
      profiles.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)),
    );
  };

  return (
    <>
    
      {profiles.map((profile) => {
        return (
          <div style={{display:'flex',flexWrap:'wrap',gap:'30px'}}>
            <h1>{profile.name}</h1>
            <h1>{profile.role}</h1>

            <button onClick={() => toggleLike(profile.id)}>
              likes {profile.likes}
            </button>
          </div>
        );
      })}
    </>
  );
};

export default SocialCard;
