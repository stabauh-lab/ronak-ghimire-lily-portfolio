export function BestFriends() {
  return <section className="best-friends" aria-labelledby="best-friends-title">
    <span className="eyebrow">MY PEOPLE</span>
    <h2 id="best-friends-title">My best friends<span>.</span></h2>
    <ul aria-label="My best friends">
      {[
        { name: 'Sanish', description: '' },
        { name: 'Chatra', description: 'Don' },
        { name: 'Tarjan', description: 'The best. No one can defeat him — arm-wrestling king.' },
        { name: 'Jeewan', description: 'Hero and Chad, but lovely.' },
        { name: 'Pushkar', description: 'Gym boy' },
      ].map(({ name, description }) => <li key={name} style={{ maxWidth: '280px' }}><span>{name}</span>{description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}</li>)}
    </ul>
  </section>;
}