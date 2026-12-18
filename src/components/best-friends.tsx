export function BestFriends() {
  return <section className="best-friends" aria-labelledby="best-friends-title">
    <span className="eyebrow">MY PEOPLE</span>
    <h2 id="best-friends-title">My best friends<span>.</span></h2>
    <ul aria-label="My best friends">
      {['Sanish', 'Chatra', 'Tarjan', 'Jeewan', 'Pushkar'].map((name) => <li key={name}>{name}</li>)}
    </ul>
  </section>;
}