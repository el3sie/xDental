export default function CustomComponents({ calendarEvent }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100%',
        background: '#2E82D6',
        color: 'white',
        padding: 10,
        borderRadius: 5,
        border: '1px solid white',
      }}
    >
      {calendarEvent.name}
    </div>
  );
}
